package repository

import (
	"context"
	"spirit-shop-backend/internal/models"

	"github.com/jackc/pgx/v5/pgxpool"
)

type Repository struct {
	pool *pgxpool.Pool
}

func NewRepository(pool *pgxpool.Pool) *Repository {
	return &Repository{pool: pool}
}

func (r *Repository) CreateUser(ctx context.Context, user *models.User) (int64, error) {
	var id int64
	err := r.pool.QueryRow(ctx, `
		INSERT INTO users (email, password_hash, username, avatar_url)
		VALUES ($1, $2, $3, $4) RETURNING id
	`, user.Email, user.PasswordHash, user.Username, user.AvatarURL).Scan(&id)
	return id, err
}

func (r *Repository) GetUserByID(ctx context.Context, id int64) (*models.User, error) {
	user := &models.User{}
	err := r.pool.QueryRow(ctx, `
		SELECT id, email, username, avatar_url, rating, rating_count, created_at, updated_at
		FROM users WHERE id = $1
	`, id).Scan(&user.ID, &user.Email, &user.Username, &user.AvatarURL, &user.Rating, &user.RatingCount, &user.CreatedAt, &user.UpdatedAt)
	if err != nil {
		return nil, err
	}
	return user, nil
}

func (r *Repository) GetUserByEmail(ctx context.Context, email string) (*models.User, error) {
	user := &models.User{}
	err := r.pool.QueryRow(ctx, `
		SELECT id, email, password_hash, username, avatar_url, rating, rating_count, created_at, updated_at
		FROM users WHERE email = $1
	`, email).Scan(&user.ID, &user.Email, &user.PasswordHash, &user.Username, &user.AvatarURL, &user.Rating, &user.RatingCount, &user.CreatedAt, &user.UpdatedAt)
	if err != nil {
		return nil, err
	}
	return user, nil
}

func (r *Repository) CreateProduct(ctx context.Context, product *models.Product) (int64, error) {
	var id int64
	err := r.pool.QueryRow(ctx, `
		INSERT INTO products (title, description, price, volume_ml, strength, category, country, region, producer_id, image_url, stock_quantity)
		VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING id
	`, product.Title, product.Description, product.Price, product.VolumeML, product.Strength, product.Category, product.Country, product.Region, product.ProducerID, product.ImageURL, product.StockQuantity).Scan(&id)
	return id, err
}

func (r *Repository) GetAllProducts(ctx context.Context) ([]*models.Product, error) {
	rows, err := r.pool.Query(ctx, `
    SELECT id, title, description, price, volume_ml, strength, category, country, region, producer_id, image_url, stock_quantity, average_rating, reviews_count, created_at, updated_at
    FROM products
  `)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var products []*models.Product
	for rows.Next() {
		product := &models.Product{}
		err := rows.Scan(&product.ID, &product.Title, &product.Description, &product.Price, &product.VolumeML, &product.Strength, &product.Category, &product.Country, &product.Region, &product.ProducerID, &product.ImageURL, &product.StockQuantity, &product.AverageRating, &product.ReviewsCount, &product.CreatedAt, &product.UpdatedAt)
		if err != nil {
			return nil, err
		}
		products = append(products, product)
	}
	return products, nil
}

func (r *Repository) GetProductByID(ctx context.Context, id int64) (*models.Product, error) {
	product := &models.Product{}
	err := r.pool.QueryRow(ctx, `
		SELECT id, title, description, price, volume_ml, strength, category, country, region, producer_id, image_url, stock_quantity, average_rating, reviews_count, created_at, updated_at
		FROM products WHERE id = $1
	`, id).Scan(&product.ID, &product.Title, &product.Description, &product.Price, &product.VolumeML, &product.Strength, &product.Category, &product.Country, &product.Region, &product.ProducerID, &product.ImageURL, &product.StockQuantity, &product.AverageRating, &product.ReviewsCount, &product.CreatedAt, &product.UpdatedAt)
	if err != nil {
		return nil, err
	}
	return product, nil
}

func (r *Repository) CreateReview(ctx context.Context, review *models.Review) (int64, error) {
	var id int64
	err := r.pool.QueryRow(ctx, `
		INSERT INTO reviews (product_id, author_id, rating, text)
		VALUES ($1, $2, $3, $4) RETURNING id
	`, review.ProductID, review.AuthorID, review.Rating, review.Text).Scan(&id)
	return id, err
}

func (r *Repository) GetReviewsByProductID(ctx context.Context, productID int64) ([]*models.Review, error) {
	rows, err := r.pool.Query(ctx, `
		SELECT id, product_id, author_id, rating, text, created_at, updated_at
		FROM reviews WHERE product_id = $1
	`, productID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var reviews []*models.Review
	for rows.Next() {
		review := &models.Review{}
		err := rows.Scan(&review.ID, &review.ProductID, &review.AuthorID, &review.Rating, &review.Text, &review.CreatedAt, &review.UpdatedAt)
		if err != nil {
			return nil, err
		}
		reviews = append(reviews, review)
	}
	return reviews, nil
}

func (r *Repository) CreateOrder(ctx context.Context, order *models.Order) (int64, error) {
	var id int64
	err := r.pool.QueryRow(ctx, `
		INSERT INTO orders (user_id, status, total_amount)
		VALUES ($1, $2, $3) RETURNING id
	`, order.UserID, order.Status, order.TotalAmount).Scan(&id)
	return id, err
}

func (r *Repository) UpdateProductStock(ctx context.Context, productID int64, delta int) error {
	_, err := r.pool.Exec(ctx, `
		UPDATE products SET stock_quantity = stock_quantity + $1 WHERE id = $2
	`, delta, productID)
	return err
}

func (r *Repository) GetOrdersByUserID(ctx context.Context, userID int64) ([]*models.Order, error) {
	rows, err := r.pool.Query(ctx, `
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
		err := rows.Scan(&order.ID, &order.UserID, &order.Status, &order.TotalAmount, &order.CreatedAt, &order.UpdatedAt)
		if err != nil {
			return nil, err
		}
		orders = append(orders, order)
	}
	return orders, nil
}

func (r *Repository) UpdateOrderStatus(ctx context.Context, id int64, status string) error {
	_, err := r.pool.Exec(ctx, `
		UPDATE orders SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2
	`, status, id)
	return err
}

func (r *Repository) AddToCart(ctx context.Context, item *models.CartItem) error {
	_, err := r.pool.Exec(ctx, `
		INSERT INTO cart_items (user_id, product_id, quantity)
		VALUES ($1, $2, $3)
		ON CONFLICT (user_id, product_id) DO UPDATE SET quantity = EXCLUDED.quantity, updated_at = CURRENT_TIMESTAMP
	`, item.UserID, item.ProductID, item.Quantity)
	return err
}

func (r *Repository) RemoveFromCart(ctx context.Context, userID, productID int64) error {
	_, err := r.pool.Exec(ctx, `DELETE FROM cart_items WHERE user_id = $1 AND product_id = $2`, userID, productID)
	return err
}

func (r *Repository) GetCartByUserID(ctx context.Context, userID int64) ([]*models.CartItem, error) {
	rows, err := r.pool.Query(ctx, `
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
		err := rows.Scan(&item.ID, &item.UserID, &item.ProductID, &item.Quantity, &item.CreatedAt, &item.UpdatedAt)
		if err != nil {
			return nil, err
		}
		items = append(items, item)
	}
	return items, nil
}

func (r *Repository) ClearCart(ctx context.Context, userID int64) error {
	_, err := r.pool.Exec(ctx, `DELETE FROM cart_items WHERE user_id = $1`, userID)
	return err
}
