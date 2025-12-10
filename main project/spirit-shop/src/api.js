import axios from 'axios';

const API_BASE = 'http://localhost:8080';

const api = axios.create({
  baseURL: API_BASE,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Функция для создания пользователя (POST /users)
export async function createUser(userData) {
  try {
    const response = await api.post('/users', userData);
    return response.data.id;
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
}

// Функция для логина (POST /login)
export async function login(loginData) {
  try {
    const response = await api.post('/login', loginData);
    return response.data.token;
  } catch (error) {
    console.error('Error logging in:', error);
    throw error;
  }
}

// Функция для получения текущего пользователя (GET /users/me)
export async function getCurrentUser() {
  try {
    const response = await api.get('/users/me');
    return response.data;
  } catch (error) {
    console.error('Error fetching current user:', error);
    throw error;
  }
}

// Функция для получения пользователя по ID (GET /users/{id})
export async function getUserById(id) {
  try {
    const response = await api.get(`/users/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching user:', error);
    throw error;
  }
}

// Функция для создания продукта (POST /products)
export async function createProduct(productData) {
  try {
    const response = await api.post('/products', productData);
    return response.data.id;
  } catch (error) {
    console.error('Error creating product:', error);
    throw error;
  }
}

// Функция для получения продукта по ID (GET /products/{id})
export async function getProductById(id) {
  try {
    const response = await api.get(`/products/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching product:', error);
    throw error;
  }
}

// Функция для получения списка всех продуктов (GET /products) — новый эндпоинт
export async function getAllProducts() {
  try {
    const response = await api.get('/products');
    return response.data;
  } catch (error) {
    console.error('Error fetching all products:', error);
    throw error;
  }
}

// Функция для создания отзыва (POST /reviews)
export async function createReview(reviewData) {
  try {
    const response = await api.post('/reviews', reviewData);
    return response.data.id;
  } catch (error) {
    console.error('Error creating review:', error);
    throw error;
  }
}

// Функция для получения отзывов по продукту (GET /products/{id}/reviews)
export async function getReviewsByProductId(productId) {
  try {
    const response = await api.get(`/products/${productId}/reviews`);
    return response.data;
  } catch (error) {
    console.error('Error fetching reviews:', error);
    throw error;
  }
}

// Функция для получения списка заказов пользователя (GET /users/{id}/orders)
export async function getOrdersByUserId(userId) {
  try {
    const response = await api.get(`/users/${userId}/orders`);
    return response.data;
  } catch (error) {
    console.error('Error fetching orders:', error);
    throw error;
  }
}

// Функция для создания заказа (POST /orders)
export async function createOrder(orderData) {
  try {
    const response = await api.post('/orders', orderData);
    return response.data.id;
  } catch (error) {
    console.error('Error creating order:', error);
    throw error;
  }
}

// Функция для получения корзины пользователя (GET /users/{id}/cart)
export async function getCartByUserId(userId) {
  try {
    const response = await api.get(`/users/${userId}/cart`);
    return response.data;
  } catch (error) {
    console.error('Error fetching cart:', error);
    throw error;
  }
}

// Функция для добавления в корзину (POST /cart)
export async function addToCart(cartItem) {
  try {
    await api.post('/cart', cartItem);
  } catch (error) {
    console.error('Error adding to cart:', error);
    throw error;
  }
}

// Функция для удаления из корзины (DELETE /cart)
export async function removeFromCart(userId, productId) {
  try {
    await api.delete(`/cart?user_id=${userId}&product_id=${productId}`);
  } catch (error) {
    console.error('Error removing from cart:', error);
    throw error;
  }
}

// Функция для обновления статуса заказа (PATCH /orders/{id}/status)
export async function updateOrderStatus(orderId, statusData) {
  try {
    await api.patch(`/orders/${orderId}/status`, statusData);
  } catch (error) {
    console.error('Error updating order status:', error);
    throw error;
  }
}

// Функция для загрузки изображения (POST /upload)
export async function uploadImage(file) {
  try {
    const formData = new FormData();
    formData.append('image', file);
    const response = await api.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data.url;
  } catch (error) {
    console.error('Error uploading image:', error);
    throw error;
  }
}
