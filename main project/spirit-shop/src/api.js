import axios from 'axios';

const API_BASE = 'http://localhost:8080';

// Функция для создания пользователя (POST /users)
export async function createUser(userData) {
  try {
    const response = await axios.post(`${API_BASE}/users`, userData);
    return response.data.id;
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
}

// Функция для получения пользователя по ID (GET /users/{id})
export async function getUserById(id) {
  try {
    const response = await axios.get(`${API_BASE}/users/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching user:', error);
    throw error;
  }
}

// Функция для создания продукта (POST /products)
export async function createProduct(productData) {
  try {
    const response = await axios.post(`${API_BASE}/products`, productData);
    return response.data.id;
  } catch (error) {
    console.error('Error creating product:', error);
    throw error;
  }
}

// Функция для получения продукта по ID (GET /products/{id})
export async function getProductById(id) {
  try {
    const response = await axios.get(`${API_BASE}/products/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching product:', error);
    throw error;
  }
}

// Функция для получения списка всех продуктов (GET /products) — новый эндпоинт
export async function getAllProducts() {
  try {
    const response = await axios.get(`${API_BASE}/products`);
    return response.data;
  } catch (error) {
    console.error('Error fetching all products:', error);
    throw error;
  }
}

// Функция для создания отзыва (POST /reviews)
export async function createReview(reviewData) {
  try {
    const response = await axios.post(`${API_BASE}/reviews`, reviewData);
    return response.data.id;
  } catch (error) {
    console.error('Error creating review:', error);
    throw error;
  }
}

// Функция для получения отзывов по продукту (GET /products/{id}/reviews)
export async function getReviewsByProductId(productId) {
  try {
    const response = await axios.get(`${API_BASE}/products/${productId}/reviews`);
    return response.data;
  } catch (error) {
    console.error('Error fetching reviews:', error);
    throw error;
  }
}

// Функция для получения списка заказов пользователя (GET /users/{id}/orders)
export async function getOrdersByUserId(userId) {
  try {
    const response = await axios.get(`${API_BASE}/users/${userId}/orders`);
    return response.data;
  } catch (error) {
    console.error('Error fetching orders:', error);
    throw error;
  }
}

// Функция для создания заказа (POST /orders)
export async function createOrder(orderData) {
  try {
    const response = await axios.post(`${API_BASE}/orders`, orderData);
    return response.data.id;
  } catch (error) {
    console.error('Error creating order:', error);
    throw error;
  }
}

// Функция для получения корзины пользователя (GET /users/{id}/cart)
export async function getCartByUserId(userId) {
  try {
    const response = await axios.get(`${API_BASE}/users/${userId}/cart`);
    return response.data;
  } catch (error) {
    console.error('Error fetching cart:', error);
    throw error;
  }
}

// Функция для добавления в корзину (POST /cart)
export async function addToCart(cartItem) {
  try {
    await axios.post(`${API_BASE}/cart`, cartItem);
  } catch (error) {
    console.error('Error adding to cart:', error);
    throw error;
  }
}

// Функция для удаления из корзины (DELETE /cart)
export async function removeFromCart(userId, productId) {
  try {
    await axios.delete(`${API_BASE}/cart?user_id=${userId}&product_id=${productId}`);
  } catch (error) {
    console.error('Error removing from cart:', error);
    throw error;
  }
}

// Функция для обновления статуса заказа (PATCH /orders/{id}/status)
export async function updateOrderStatus(orderId, statusData) {
  try {
    await axios.patch(`${API_BASE}/orders/${orderId}/status`, statusData);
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
    const response = await axios.post(`${API_BASE}/upload`, formData, {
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
