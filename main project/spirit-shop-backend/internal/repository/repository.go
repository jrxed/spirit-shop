package repository

import (
	"context"
	"fmt"
	"spirit-shop-backend/internal/models"
	"time"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgconn"
	"github.com/jackc/pgx/v5/pgxpool"
)

func formatDate(t time.Time) string {
	day := t.Day()
	month := t.Month().String()
	year := t.Year()
	return fmt.Sprintf("%s %d, %d", month, day, year)
}

type queryer interface {
	Exec(context.Context, string, ...interface{}) (pgconn.CommandTag, error)
	Query(context.Context, string, ...interface{}) (pgx.Rows, error)
	QueryRow(context.Context, string, ...interface{}) pgx.Row
}

type Repository struct {
	pool *pgxpool.Pool
}

func NewRepository(pool *pgxpool.Pool) *Repository {
	return &Repository{pool: pool}
}

func (r *Repository) Pool() *pgxpool.Pool {
	return r.pool
}

func (r *Repository) getQueryer(tx pgx.Tx) queryer {
	if tx != nil {
		return tx
	}
	return r.pool
}

func (r *Repository) CreateUser(ctx context.Context, tx pgx.Tx, user *models.User) (int64, error) {
	q := r.getQueryer(tx)
	var id int64
	err := q.QueryRow(ctx, `
		INSERT INTO users (email, password_hash, username, avatar_url)
		VALUES ($1, $2, $3, $4) RETURNING id
	`, user.Email, user.PasswordHash, user.Username, user.AvatarURL).Scan(&id)
	return id, err
}

func (r *Repository) GetUserByID(ctx context.Context, tx pgx.Tx, id int64) (*models.User, error) {
	q := r.getQueryer(tx)
	user := &models.User{}
	err := q.QueryRow(ctx, `
		SELECT id, email, username, avatar_url, rating, rating_count, created_at, updated_at
		FROM users WHERE id = $1
	`, id).Scan(&user.ID, &user.Email, &user.Username, &user.AvatarURL, &user.Rating, &user.RatingCount, &user.CreatedAtRaw, &user.UpdatedAtRaw)
	if err != nil {
		return nil, err
	}
	user.CreatedAt = formatDate(user.CreatedAtRaw)
	user.UpdatedAt = formatDate(user.UpdatedAtRaw)
	return user, nil
}

func (r *Repository) GetUserByEmail(ctx context.Context, tx pgx.Tx, email string) (*models.User, error) {
	q := r.getQueryer(tx)
	user := &models.User{}
	err := q.QueryRow(ctx, `
		SELECT id, email, password_hash, username, avatar_url, rating, rating_count, created_at, updated_at
		FROM users WHERE email = $1
	`, email).Scan(&user.ID, &user.Email, &user.PasswordHash, &user.Username, &user.AvatarURL, &user.Rating, &user.RatingCount, &user.CreatedAtRaw, &user.UpdatedAtRaw)
	if err != nil {
		return nil, err
	}
	user.CreatedAt = formatDate(user.CreatedAtRaw)
	user.UpdatedAt = formatDate(user.UpdatedAtRaw)
	return user, nil
}

func (r *Repository) CreateProduct(ctx context.Context, tx pgx.Tx, product *models.Product) (int64, error) {
	q := r.getQueryer(tx)
	var id int64
	err := q.QueryRow(ctx, `
		INSERT INTO products (title, description, price, volume_ml, strength, category, country, region, producer_id, image_url, stock_quantity)
		VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING id
	`, product.Title, product.Description, product.Price, product.VolumeML, product.Strength, product.Category, product.Country, product.Region, product.ProducerID, product.ImageURL, product.StockQuantity).Scan(&id)
	return id, err
}

func (r *Repository) GetAllProducts(ctx context.Context, tx pgx.Tx) ([]*models.Product, error) {
	q := r.getQueryer(tx)
	rows, err := q.Query(ctx, `
    SELECT p.id, p.title, p.description, p.price, p.volume_ml, p.strength, p.category, p.country, p.region, p.producer_id, u.username as producer_username, p.image_url, p.stock_quantity, p.average_rating, p.reviews_count, p.created_at, p.updated_at
    FROM products p
		JOIN users u ON p.producer_id = u.id
  `)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var products []*models.Product
	for rows.Next() {
		product := &models.Product{}
		err := rows.Scan(&product.ID, &product.Title, &product.Description, &product.Price, &product.VolumeML, &product.Strength, &product.Category, &product.Country, &product.Region, &product.ProducerID, &product.ProducerUsername, &product.ImageURL, &product.StockQuantity, &product.AverageRating, &product.ReviewsCount, &product.CreatedAtRaw, &product.UpdatedAtRaw)
		if err != nil {
			return nil, err
		}
		product.CreatedAt = formatDate(product.CreatedAtRaw)
		product.UpdatedAt = formatDate(product.UpdatedAtRaw)
		products = append(products, product)
	}
	return products, nil
}

func (r *Repository) GetProductByID(ctx context.Context, tx pgx.Tx, id int64) (*models.Product, error) {
	q := r.getQueryer(tx)
	product := &models.Product{}
	err := q.QueryRow(ctx, `
    SELECT p.id, p.title, p.description, p.price, p.volume_ml, p.strength, p.category, p.country, p.region, p.producer_id, u.username as producer_username, p.image_url, p.stock_quantity, p.average_rating, p.reviews_count, p.created_at, p.updated_at
		FROM products p
		JOIN users u ON p.producer_id = u.id
		WHERE p.id = $1
	`, id).Scan(&product.ID, &product.Title, &product.Description, &product.Price, &product.VolumeML, &product.Strength, &product.Category, &product.Country, &product.Region, &product.ProducerID, &product.ProducerUsername, &product.ImageURL, &product.StockQuantity, &product.AverageRating, &product.ReviewsCount, &product.CreatedAtRaw, &product.UpdatedAtRaw)
	if err != nil {
		return nil, err
	}
	product.CreatedAt = formatDate(product.CreatedAtRaw)
	product.UpdatedAt = formatDate(product.UpdatedAtRaw)
	return product, nil
}

func (r *Repository) CreateReview(ctx context.Context, tx pgx.Tx, review *models.Review) (int64, error) {
	q := r.getQueryer(tx)
	var id int64
	err := q.QueryRow(ctx, `
		INSERT INTO reviews (product_id, author_id, rating, text)
		VALUES ($1, $2, $3, $4) RETURNING id
	`, review.ProductID, review.AuthorID, review.Rating, review.Text).Scan(&id)
	return id, err
}

func (r *Repository) GetReviewsByProductID(ctx context.Context, tx pgx.Tx, productID int64) ([]*models.Review, error) {
	q := r.getQueryer(tx)
	rows, err := q.Query(ctx, `
		SELECT r.id, r.product_id, r.author_id, u.username, r.rating, r.text, r.created_at, r.updated_at
		FROM reviews r
		JOIN users u ON r.author_id = u.id
		WHERE product_id = $1
	`, productID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var reviews []*models.Review
	for rows.Next() {
		review := &models.Review{}
		err := rows.Scan(&review.ID, &review.ProductID, &review.AuthorID, &review.Username, &review.Rating, &review.Text, &review.CreatedAtRaw, &review.UpdatedAtRaw)
		if err != nil {
			return nil, err
		}
		review.CreatedAt = formatDate(review.CreatedAtRaw)
		review.UpdatedAt = formatDate(review.UpdatedAtRaw)
		reviews = append(reviews, review)
	}
	return reviews, nil
}

func (r *Repository) CreateOrder(ctx context.Context, tx pgx.Tx, order *models.Order) (int64, error) {
	q := r.getQueryer(tx)
	var id int64
	err := q.QueryRow(ctx, `
		INSERT INTO orders (user_id, status, total_amount)
		VALUES ($1, $2, $3) RETURNING id
	`, order.UserID, order.Status, order.TotalAmount).Scan(&id)
	return id, err
}

func (r *Repository) UpdateProductStock(ctx context.Context, tx pgx.Tx, productID int64, delta int) error {
	q := r.getQueryer(tx)
	_, err := q.Exec(ctx, `
		UPDATE products SET stock_quantity = stock_quantity + $1 WHERE id = $2
	`, delta, productID)
	return err
}

func (r *Repository) GetOrdersByUserID(ctx context.Context, tx pgx.Tx, userID int64) ([]*models.Order, error) {
	q := r.getQueryer(tx)
	rows, err := q.Query(ctx, `
		SELECT id, user_id, status, total_amount, created_at, updated_at
		FROM orders WHERE user_id = $1
	`, userID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var orders []*models.Order
	for rows.Next() {
		order := &models.Order{}
		err := rows.Scan(&order.ID, &order.UserID, &order.Status, &order.TotalAmount, &order.CreatedAtRaw, &order.UpdatedAtRaw)
		if err != nil {
			return nil, err
		}
		order.CreatedAt = formatDate(order.CreatedAtRaw)
		order.UpdatedAt = formatDate(order.UpdatedAtRaw)
		orders = append(orders, order)
	}
	return orders, nil
}

func (r *Repository) UpdateOrderStatus(ctx context.Context, tx pgx.Tx, id int64, status string) error {
	q := r.getQueryer(tx)
	_, err := q.Exec(ctx, `
		UPDATE orders SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2
	`, status, id)
	return err
}

func (r *Repository) AddToCart(ctx context.Context, tx pgx.Tx, item *models.CartItem) error {
	q := r.getQueryer(tx)
	_, err := q.Exec(ctx, `
		INSERT INTO cart_items (user_id, product_id, quantity)
		VALUES ($1, $2, $3)
		ON CONFLICT (user_id, product_id) DO UPDATE SET quantity = EXCLUDED.quantity, updated_at = CURRENT_TIMESTAMP
	`, item.UserID, item.ProductID, item.Quantity)
	return err
}

func (r *Repository) RemoveFromCart(ctx context.Context, tx pgx.Tx, userID, productID int64) error {
	q := r.getQueryer(tx)
	_, err := q.Exec(ctx, `DELETE FROM cart_items WHERE user_id = $1 AND product_id = $2`, userID, productID)
	return err
}

func (r *Repository) GetCartByUserID(ctx context.Context, tx pgx.Tx, userID int64) ([]*models.CartItem, error) {
	q := r.getQueryer(tx)
	rows, err := q.Query(ctx, `
		SELECT id, user_id, product_id, quantity, created_at, updated_at
		FROM cart_items WHERE user_id = $1
	`, userID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var items []*models.CartItem
	for rows.Next() {
		item := &models.CartItem{}
		err := rows.Scan(&item.ID, &item.UserID, &item.ProductID, &item.Quantity, &item.CreatedAtRaw, &item.UpdatedAtRaw)
		if err != nil {
			return nil, err
		}
		item.CreatedAt = formatDate(item.CreatedAtRaw)
		item.UpdatedAt = formatDate(item.UpdatedAtRaw)
		items = append(items, item)
	}
	return items, nil
}

func (r *Repository) ClearCart(ctx context.Context, tx pgx.Tx, userID int64) error {
	q := r.getQueryer(tx)
	_, err := q.Exec(ctx, `DELETE FROM cart_items WHERE user_id = $1`, userID)
	return err
}

func (r *Repository) GetAverageAndCountForProduct(ctx context.Context, tx pgx.Tx, productID int64) (float64, int, error) {
	q := r.getQueryer(tx)
	var avg float64
	var count int
	err := q.QueryRow(ctx, `
		SELECT COALESCE(AVG(rating)::float, 0), COUNT(*) 
		FROM reviews 
		WHERE product_id = $1
	`, productID).Scan(&avg, &count)
	return avg, count, err
}

func (r *Repository) GetAverageAndCountForUserProducts(ctx context.Context, tx pgx.Tx, userID int64) (float64, int, error) {
	q := r.getQueryer(tx)
	var avg float64
	var count int
	err := q.QueryRow(ctx, `
		SELECT COALESCE(AVG(r.rating)::float, 0), COUNT(*) 
		FROM reviews r 
		JOIN products p ON r.product_id = p.id 
		WHERE p.producer_id = $1
	`, userID).Scan(&avg, &count)
	return avg, count, err
}

func (r *Repository) UpdateProductRating(ctx context.Context, tx pgx.Tx, productID int64, avg float64, count int) error {
	q := r.getQueryer(tx)
	_, err := q.Exec(ctx, `
		UPDATE products 
		SET average_rating = $1, reviews_count = $2, updated_at = CURRENT_TIMESTAMP 
		WHERE id = $3
	`, avg, count, productID)
	return err
}

func (r *Repository) UpdateUserRating(ctx context.Context, tx pgx.Tx, userID int64, avg float64, count int) error {
	q := r.getQueryer(tx)
	_, err := q.Exec(ctx, `
		UPDATE users 
		SET rating = $1, rating_count = $2, updated_at = CURRENT_TIMESTAMP 
		WHERE id = $3
	`, avg, count, userID)
	return err
}

func (r *Repository) GetMultipleProductInfo(ctx context.Context, tx pgx.Tx, productIDs []int64) (map[int64]struct {
	Price float64
	Stock int
}, error) {
	q := r.getQueryer(tx)

	rows, err := q.Query(ctx, `
		SELECT id, price, stock_quantity
		FROM products
		WHERE id = ANY($1)
		FOR UPDATE
	`, productIDs)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	productMap := make(map[int64]struct {
		Price float64
		Stock int
	})
	for rows.Next() {
		var id int64
		var price float64
		var stock int
		if err := rows.Scan(&id, &price, &stock); err != nil {
			return nil, err
		}
		productMap[id] = struct {
			Price float64
			Stock int
		}{Price: price, Stock: stock}
	}
	if err := rows.Err(); err != nil {
		return nil, err
	}

	return productMap, nil
}

func (r *Repository) UpdateMultipleProductStockQuantity(ctx context.Context, tx pgx.Tx, deltas []struct {
	Id    int64
	Delta int
}) error {
	q := r.getQueryer(tx)

	query := `UPDATE products AS p
		SET stock_quantity = p.stock_quantity + v.delta
		FROM (VALUES `
	args := make([]interface{}, 0, len(deltas)*2)
	for i, d := range deltas {
		if i > 0 {
			query += ", "
		}
		query += fmt.Sprintf("($%d::bigint, $%d::bigint)", i*2+1, i*2+2)
		args = append(args, d.Id, d.Delta)
	}
	query += `) AS v(id, delta)
		WHERE p.id = v.id`

	_, err := q.Exec(ctx, query, args...)

	return err
}
