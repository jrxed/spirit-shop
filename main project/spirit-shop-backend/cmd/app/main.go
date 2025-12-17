package main

import (
	"context"
	"log"
	"net/http"
	"os"
	"os/signal"
	"path/filepath"
	"syscall"
	"time"

	"spirit-shop-backend/internal/handler"
	"spirit-shop-backend/internal/repository"
	"spirit-shop-backend/internal/service"

	"github.com/go-chi/chi/v5"
	"github.com/go-chi/chi/v5/middleware"
	"github.com/go-chi/cors"
	"github.com/go-chi/jwtauth/v5"
	"github.com/jackc/pgx/v5/pgxpool"
)

const PublicDir = "../spirit-shop/public"
const TokenSecret = "your-very-secret-key-change-in-production-1234567890"

var TokenAuth *jwtauth.JWTAuth

func init() {
	TokenAuth = jwtauth.New("HS256", []byte(TokenSecret), nil)
}

func main() {
	dsn := "postgres://admin:password@localhost:7000/spirit_shop?sslmode=disable"
	pool, err := pgxpool.New(context.Background(), dsn)
	if err != nil {
		log.Fatalf("Unable to connect to database: %v", err)
	}
	defer pool.Close()

	repo := repository.NewRepository(pool)
	svc := service.NewService(repo)
	h := handler.NewHandler(svc)

	r := chi.NewRouter()
	r.Use(middleware.Logger)
	r.Use(middleware.Recoverer)

	r.Use(cors.Handler(cors.Options{
		AllowedOrigins:   []string{"http://localhost:3000", "http://localhost:*"},
		AllowedMethods:   []string{"GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"},
		AllowedHeaders:   []string{"Accept", "Authorization", "Content-Type", "X-CSRF-Token"},
		ExposedHeaders:   []string{"Link"},
		AllowCredentials: true,
		MaxAge:           300,
	}))

	r.Mount("/img", http.StripPrefix("/img", http.FileServer(http.Dir(filepath.Join(PublicDir, "img")))))

	r.Post("/users", h.CreateUser)
	r.Post("/login", h.Login)
	r.Get("/products", h.GetAllProducts)
	r.Get("/products/{id}", h.GetProductByID)
	r.Get("/products/{id}/reviews", h.GetReviewsByProductID)

	r.Group(func(r chi.Router) {
		r.Use(jwtauth.Verifier(TokenAuth))
		r.Use(jwtauth.Authenticator(TokenAuth))

		r.Get("/users/me", h.GetCurrentUser)
		r.Get("/users/{id}", h.GetUserByID)
		r.Post("/products", h.CreateProduct)
		r.Post("/reviews", h.CreateReview)
		r.Get("/users/{id}/orders", h.GetOrdersByUserID)
		r.Post("/orders", h.CreateOrder)
		r.Get("/users/{id}/cart", h.GetCartByUserID)
		r.Post("/cart", h.AddToCart)
		r.Delete("/cart", h.RemoveFromCart)
		r.Patch("/orders/{id}/status", h.UpdateOrderStatus)
		r.Post("/upload", h.UploadImage)
	})

	srv := &http.Server{
		Addr:    ":8080",
		Handler: r,
	}

	go func() {
		if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Fatalf("listen: %s\n", err)
		}
	}()

	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
	<-quit
	log.Println("Shutting down server...")

	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()
	if err := srv.Shutdown(ctx); err != nil {
		log.Fatal("Server forced to shutdown: ", err)
	}
	log.Println("Server exiting")
}
