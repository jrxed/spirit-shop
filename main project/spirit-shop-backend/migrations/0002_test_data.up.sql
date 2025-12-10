-- Вставка тестового пользователя (производителя)
INSERT INTO users (email, password_hash, username, avatar_url)
VALUES ('producer@example.com', 'hashedpassword', 'producer1', 'https://example.com/producer.jpg');

-- Вставка тестового пользователя (покупателя)
INSERT INTO users (email, password_hash, username)
VALUES ('buyer@example.com', 'hashedpassword', 'buyer1');

-- Вставка тестового товара
INSERT INTO products (title, description, price, volume_ml, strength, category, producer_id, stock_quantity)
VALUES ('Test Vodka', 'Premium vodka', 30.50, 1000, 40.0, 'Vodka', 1, 20);

INSERT INTO products (title, description, price, volume_ml, strength, category, producer_id, stock_quantity)
VALUES ('Test Wine', 'Red wine', 25.00, 750, 13.5, 'Wine', 1, 15);

-- Вставка тестового отзыва
INSERT INTO reviews (product_id, author_id, rating, text)
VALUES (1, 2, 4, 'Good quality');

-- Вставка тестового заказа (Pending)
INSERT INTO orders (user_id, status, total_amount)
VALUES (2, 'Pending', 55.50);

-- Вставка деталей заказа
INSERT INTO order_items (order_id, product_id, quantity, price)
VALUES (1, 1, 1, 30.50), (1, 2, 1, 25.00);

-- Вставка в корзину (для тестирования)
INSERT INTO cart_items (user_id, product_id, quantity)
VALUES (2, 1, 3);
