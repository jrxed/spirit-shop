package service

import (
	"context"
	"errors"
	"fmt"
	"io"
	"mime/multipart"
	"os"
	"path/filepath"
	"spirit-shop-backend/internal/models"
	"spirit-shop-backend/internal/repository"
	"strconv"
	"time"

	"github.com/golang-jwt/jwt/v5"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
	"golang.org/x/crypto/bcrypt"
)

const ImgDir = "../spirit-shop/public/img"
const JWT_SECRET = "your-very-secret-key-change-in-production-1234567890"

type Service struct {
	repo *repository.Repository
}

func NewService(repo *repository.Repository) *Service {
	return &Service{repo: repo}
}

func (s *Service) beginTx(ctx context.Context) (*pgxpool.Conn, pgx.Tx, error) {
	conn, err := s.repo.Pool().Acquire(ctx)
	if err != nil {
		return nil, nil, err
	}
	tx, err := conn.BeginTx(ctx, pgx.TxOptions{})
	if err != nil {
		conn.Release()
		return nil, nil, err
	}
	return conn, tx, nil
}

func (s *Service) CreateUser(ctx context.Context, req *models.CreateUserRequest) (int64, error) {
	hashedPassword, err := bcrypt.GenerateFromPassword([]byte(req.Password), bcrypt.DefaultCost)
	if err != nil {
		return 0, err
	}
	user := &models.User{
		Email:        req.Email,
		PasswordHash: string(hashedPassword),
		Username:     req.Username,
		AvatarURL:    req.AvatarURL,
	}
	return s.repo.CreateUser(ctx, nil, user)
}

func (s *Service) Login(ctx context.Context, req *models.LoginRequest) (string, error) {
	user, err := s.repo.GetUserByEmail(ctx, nil, req.Email)
	if err != nil {
		return "", errors.New("user not found")
	}
	if err := bcrypt.CompareHashAndPassword([]byte(user.PasswordHash), []byte(req.Password)); err != nil {
		return "", errors.New("invalid password")
	}
	token := jwt.NewWithClaims(jwt.SigningMethodHS256, jwt.MapClaims{
		"user_id": user.ID,
		"exp":     time.Now().Add(time.Hour * 24).Unix(),
	})
	return token.SignedString([]byte(JWT_SECRET))
}

func (s *Service) GetUserByID(ctx context.Context, id int64) (*models.User, error) {
	return s.repo.GetUserByID(ctx, nil, id)
}

func (s *Service) CreateProduct(ctx context.Context, req *models.CreateProductRequest) (int64, error) {
	price, err := strconv.ParseFloat(req.Price, 64)
	if err != nil {
		return 0, errors.New("invalid price format")
	}
	volumeML, err := strconv.ParseInt(req.VolumeML, 10, 32)
	if err != nil {
		return 0, errors.New("invalid volume_ml format")
	}
	strength, err := strconv.ParseFloat(req.Strength, 64)
	if err != nil {
		return 0, errors.New("invalid strength format")
	}
	stockQuantity, err := strconv.ParseInt(req.StockQuantity, 10, 32)
	if err != nil {
		return 0, errors.New("invalid stock_quantity format")
	}

	product := &models.Product{
		Title:            req.Title,
		Description:      req.Description,
		Price:            price,
		VolumeML:         int(volumeML),
		Strength:         strength,
		Category:         req.Category,
		Country:          req.Country,
		Region:           req.Region,
		ProducerID:       req.ProducerID,
		ProducerUsername: nil,
		ImageURL:         req.ImageURL,
		StockQuantity:    int(stockQuantity),
	}
	return s.repo.CreateProduct(ctx, nil, product)
}

func (s *Service) GetAllProducts(ctx context.Context) ([]*models.Product, error) {
	return s.repo.GetAllProducts(ctx, nil)
}

func (s *Service) GetProductByID(ctx context.Context, id int64) (*models.Product, error) {
	return s.repo.GetProductByID(ctx, nil, id)
}

func (s *Service) CreateReview(ctx context.Context, req *models.CreateReviewRequest) (int64, error) {
	conn, tx, err := s.beginTx(ctx)
	if err != nil {
		return 0, err
	}
	defer conn.Release()
	defer tx.Rollback(ctx)

	review := &models.Review{
		ProductID: req.ProductID,
		AuthorID:  req.AuthorID,
		Rating:    req.Rating,
		Text:      req.Text,
	}
	id, err := s.repo.CreateReview(ctx, tx, review)
	if err != nil {
		return 0, err
	}

	productAvg, productCount, err := s.repo.GetAverageAndCountForProduct(ctx, tx, req.ProductID)
	if err != nil {
		return id, err
	}
	err = s.repo.UpdateProductRating(ctx, tx, req.ProductID, productAvg, productCount)
	if err != nil {
		return id, err
	}

	product, err := s.repo.GetProductByID(ctx, tx, req.ProductID)
	if err != nil {
		return id, err
	}
	producerID := product.ProducerID

	userAvg, userCount, err := s.repo.GetAverageAndCountForUserProducts(ctx, tx, producerID)
	if err != nil {
		return id, err
	}
	err = s.repo.UpdateUserRating(ctx, tx, producerID, userAvg, userCount)
	if err != nil {
		return id, err
	}

	if err := tx.Commit(ctx); err != nil {
		return id, err
	}
	return id, nil
}

func (s *Service) GetReviewsByProductID(ctx context.Context, productID int64) ([]*models.Review, error) {
	return s.repo.GetReviewsByProductID(ctx, nil, productID)
}

func (s *Service) CreateOrder(ctx context.Context, req *models.CreateOrderRequest) (int64, error) {
	conn, tx, err := s.beginTx(ctx)
	if err != nil {
		return 0, err
	}
	defer conn.Release()
	defer tx.Rollback(ctx)

	cartItems, err := s.repo.GetCartByUserID(ctx, tx, req.UserID)
	if err != nil || len(cartItems) == 0 {
		return 0, errors.New("cart is empty or error")
	}

	productIDs := make([]int64, len(cartItems))
	for i, item := range cartItems {
		productIDs[i] = item.ProductID
	}

	rows, err := tx.Query(ctx, `
		SELECT id, price, stock_quantity
		FROM products
		WHERE id = ANY($1)
		FOR UPDATE
	`, productIDs)
	if err != nil {
		return 0, err
	}
	defer rows.Close()

	productMap := make(map[int64]struct {
		price float64
		stock int
	})
	for rows.Next() {
		var id int64
		var price float64
		var stock int
		if err := rows.Scan(&id, &price, &stock); err != nil {
			return 0, err
		}
		productMap[id] = struct {
			price float64
			stock int
		}{price: price, stock: stock}
	}
	if err := rows.Err(); err != nil {
		return 0, err
	}

	var total float64
	deltas := make([]struct {
		id    int64
		delta int
	}, len(cartItems))
	for i, item := range cartItems {
		p, ok := productMap[item.ProductID]
		if !ok {
			return 0, errors.New("product not found")
		}
		if p.stock < item.Quantity {
			return 0, errors.New("insufficient stock")
		}
		total += p.price * float64(item.Quantity)
		deltas[i] = struct {
			id    int64
			delta int
		}{id: item.ProductID, delta: -item.Quantity}
	}

	if len(deltas) > 0 {
		query := `UPDATE products AS p
			SET stock_quantity = p.stock_quantity + v.delta
			FROM (VALUES `
		args := make([]interface{}, 0, len(deltas)*2)
		for i, d := range deltas {
			if i > 0 {
				query += ", "
			}
			query += fmt.Sprintf("($%d::bigint, $%d::bigint)", i*2+1, i*2+2)
			args = append(args, d.id, d.delta)
		}
		query += `) AS v(id, delta)
			WHERE p.id = v.id`

		if _, err := tx.Exec(ctx, query, args...); err != nil {
			return 0, err
		}
	}

	order := &models.Order{
		UserID:      req.UserID,
		Status:      "Pending",
		TotalAmount: total,
	}
	id, err := s.repo.CreateOrder(ctx, tx, order)
	if err != nil {
		return 0, err
	}

	err = s.repo.ClearCart(ctx, tx, req.UserID)
	if err != nil {
		return id, err
	}

	if err := tx.Commit(ctx); err != nil {
		return id, err
	}
	return id, nil
}

func (s *Service) GetOrdersByUserID(ctx context.Context, userID int64) ([]*models.Order, error) {
	return s.repo.GetOrdersByUserID(ctx, nil, userID)
}

func (s *Service) UpdateOrderStatus(ctx context.Context, id int64, status string) error {
	return s.repo.UpdateOrderStatus(ctx, nil, id, status)
}

func (s *Service) AddToCart(ctx context.Context, req *models.AddToCartRequest) error {
	conn, tx, err := s.beginTx(ctx)
	if err != nil {
		return err
	}
	defer conn.Release()
	defer tx.Rollback(ctx)

	product, err := s.repo.GetProductByID(ctx, tx, req.ProductID)
	if err != nil {
		return err
	}
	currentItems, err := s.repo.GetCartByUserID(ctx, tx, req.UserID)
	if err != nil {
		return err
	}
	currentQty := 0
	for _, item := range currentItems {
		if item.ProductID == req.ProductID {
			currentQty = item.Quantity
			break
		}
	}
	targetQuantity := currentQty + req.Quantity

	if product.StockQuantity < targetQuantity {
		return errors.New("insufficient stock")
	}
	item := &models.CartItem{
		UserID:    req.UserID,
		ProductID: req.ProductID,
		Quantity:  targetQuantity,
	}
	err = s.repo.AddToCart(ctx, tx, item)
	if err != nil {
		return err
	}

	return tx.Commit(ctx)
}

func (s *Service) RemoveFromCart(ctx context.Context, userID, productID int64) error {
	return s.repo.RemoveFromCart(ctx, nil, userID, productID)
}

func (s *Service) GetCartByUserID(ctx context.Context, userID int64) ([]*models.CartItem, error) {
	return s.repo.GetCartByUserID(ctx, nil, userID)
}

func (s *Service) UploadImage(ctx context.Context, fh *multipart.FileHeader) (string, error) {
	if err := os.MkdirAll(ImgDir, 0755); err != nil {
		return "", err
	}

	src, err := fh.Open()
	if err != nil {
		return "", err
	}
	defer src.Close()

	ext := filepath.Ext(fh.Filename)
	uniqueName := fmt.Sprintf("%d%s", time.Now().UnixNano(), ext)
	dstPath := filepath.Join(ImgDir, uniqueName)

	dst, err := os.Create(dstPath)
	if err != nil {
		return "", err
	}
	defer dst.Close()

	if _, err := io.Copy(dst, src); err != nil {
		return "", err
	}

	return "/img/" + uniqueName, nil
}
