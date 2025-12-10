-- 1. Продавцы
INSERT INTO users (email, password_hash, username, avatar_url, created_at)
VALUES 
('info@spiritmasters.com', '$2y$10$fakehash1234567890abcdef', 'Spirit Masters', 'SM', '2021-06-01'),
('info@premiumwines.com',  '$2y$10$fakehash1234567890abcdef', 'Premium Wines Co.', 'PW', '2020-03-01'),
('info@hopculture.com',    '$2y$10$fakehash1234567890abcdef', 'Hop Culture Brewery', 'HC', '2022-09-01');

-- 2. Товары
INSERT INTO products (title, description, price, volume_ml, strength, category, producer_id, stock_quantity, image_url, average_rating, reviews_count)
VALUES
('Macallan 18 Year Single Malt', 'Rich and complex Scotch whisky aged for 18 years...', 459.99, 750, 43.0, 'Whiskey', 1, 10, '/img/whiskey.jpg', 4.9, 3),
('Château Margaux 2015',         'A legendary Bordeaux wine...',                   299.99, 750, 13.5, 'Wine',      2, 15, '/img/wine.jpg',     4.8, 0),
('Grey Goose Vodka',             'Ultra-premium French vodka...',                  49.99,  750, 40.0, 'Vodka',     1, 20, '/img/vodka.jpg',    4.6, 0),
('Dom Pérignon Vintage 2012',    'Prestigious champagne...',                      189.99, 750, 12.5, 'Champagne', 2,  0, '/img/champagne.jpg',4.7, 0),
('Craft IPA Collection',         'A selection of artisanal IPAs...',               24.99, 1980, 6.5, 'Beer',      3, 25, '/img/beer.jpg',     4.4, 0);

-- 3. Покупатели для отзывов
INSERT INTO users (email, password_hash, username, created_at)
VALUES
('wine_enthusiast@example.com', '$2y$10$buyerhash1', 'Wine Enthusiast',   '2024-01-01'),
('connoisseur@example.com',     '$2y$10$buyerhash2', 'Connoisseur23',     '2024-01-01'),
('spirit_lover@example.com',    '$2y$10$buyerhash3', 'Spirit Lover',      '2024-01-01');

-- 4. Отзывы
INSERT INTO reviews (product_id, author_id, rating, text, created_at)
VALUES
(1, 4, 5, 'Exceptional quality and taste. Highly recommended!', '2024-09-15'),
(1, 5, 5, 'Great value for money. Good packaging and delivery.', '2024-09-10'),
(1, 6, 5, 'Perfect for special occasions. Outstanding flavor profile.', '2024-09-05');
