package models

import "time"

type User struct {
	ID           int64     `json:"id"`
	Email        string    `json:"email"`
	PasswordHash string    `json:"-"`
	Username     string    `json:"username"`
	AvatarURL    *string   `json:"avatar_url,omitempty"`
	Rating       float64   `json:"rating"`
	RatingCount  int       `json:"rating_count"`
	CreatedAt    string    `json:"created_at"`
	UpdatedAt    string    `json:"updated_at"`
	CreatedAtRaw time.Time `json:"created_at_raw"`
	UpdatedAtRaw time.Time `json:"updated_at_raw"`
}

type Product struct {
	ID               int64     `json:"id"`
	Title            string    `json:"title"`
	Description      string    `json:"description"`
	Price            float64   `json:"price"`
	VolumeML         int       `json:"volume_ml"`
	Strength         float64   `json:"strength"`
	Category         string    `json:"category"`
	Country          *string   `json:"country,omitempty"`
	Region           *string   `json:"region,omitempty"`
	ProducerID       int64     `json:"producer_id"`
	ProducerUsername *string   `json:"producer_username,omitempty"`
	ImageURL         *string   `json:"image_url,omitempty"`
	StockQuantity    int       `json:"stock_quantity"`
	AverageRating    float64   `json:"average_rating"`
	ReviewsCount     int       `json:"reviews_count"`
	CreatedAt        string    `json:"created_at"`
	UpdatedAt        string    `json:"updated_at"`
	CreatedAtRaw     time.Time `json:"created_at_raw"`
	UpdatedAtRaw     time.Time `json:"updated_at_raw"`
}

type Review struct {
	ID           int64     `json:"id"`
	ProductID    int64     `json:"product_id"`
	AuthorID     int64     `json:"author_id"`
	Username     *string   `json:"username"`
	Rating       int       `json:"rating"`
	Text         *string   `json:"text,omitempty"`
	CreatedAt    string    `json:"created_at"`
	UpdatedAt    string    `json:"updated_at"`
	CreatedAtRaw time.Time `json:"created_at_raw"`
	UpdatedAtRaw time.Time `json:"updated_at_raw"`
}

type Order struct {
	ID           int64     `json:"id"`
	UserID       int64     `json:"user_id"`
	Status       string    `json:"status"`
	TotalAmount  float64   `json:"total_amount"`
	CreatedAt    string    `json:"created_at"`
	UpdatedAt    string    `json:"updated_at"`
	CreatedAtRaw time.Time `json:"created_at_raw"`
	UpdatedAtRaw time.Time `json:"updated_at_raw"`
}

type CartItem struct {
	ID           int64     `json:"id"`
	UserID       int64     `json:"user_id"`
	ProductID    int64     `json:"product_id"`
	Quantity     int       `json:"quantity"`
	CreatedAt    string    `json:"created_at"`
	UpdatedAt    string    `json:"updated_at"`
	CreatedAtRaw time.Time `json:"created_at_raw"`
	UpdatedAtRaw time.Time `json:"updated_at_raw"`
}

type CreateUserRequest struct {
	Email     string  `json:"email"`
	Password  string  `json:"password"`
	Username  string  `json:"username"`
	AvatarURL *string `json:"avatar_url,omitempty"`
}

type LoginRequest struct {
	Email    string `json:"email"`
	Password string `json:"password"`
}

type CreateProductRequest struct {
	Title         string  `json:"title"`
	Description   string  `json:"description"`
	Price         string  `json:"price"`
	VolumeML      string  `json:"volume_ml"`
	Strength      string  `json:"strength"`
	Category      string  `json:"category"`
	Country       *string `json:"country,omitempty"`
	Region        *string `json:"region,omitempty"`
	ProducerID    int64   `json:"producer_id"`
	ImageURL      *string `json:"image_url,omitempty"`
	StockQuantity string  `json:"stock_quantity"`
}

type CreateReviewRequest struct {
	ProductID int64   `json:"product_id"`
	AuthorID  int64   `json:"author_id"`
	Rating    int     `json:"rating"`
	Text      *string `json:"text,omitempty"`
}

type CreateOrderRequest struct {
	UserID int64 `json:"user_id"`
}

type AddToCartRequest struct {
	UserID    int64 `json:"user_id"`
	ProductID int64 `json:"product_id"`
	Quantity  int   `json:"quantity"`
}

type UpdateOrderStatusRequest struct {
	Status string `json:"status"`
}
