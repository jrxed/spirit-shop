# Проект по курсу Full-stack разработка 2025

## Тема проекта
Проект будет представлять собой систему, реализующую размещение и продажу алкогольных напитков, предполагающую возможность авторизации, оставления отзывов, отслеживания рейтинга пользователей (как потребителей, так и производителей), а также управление через API (поиск / добавление / удаление / покупка товаров).

## Структура проекта
### Сайт
Предполаются страницы:
- авторизация (или регистрация)
- профиль (как свой, так и другого человека)
- главная страница (поиск продукции)
- корзина
- регистрация своего товара
- описание товара

### Макет сайта
https://www.figma.com/design/meAYwhXlAUEXIXy4X8WBqI/site-model?node-id=1-652&m=dev&t=iKL1drLIUUo76CJW-1

### Модель данных (Backend)

#### Сущность User (пользователь)
- ID
- Email (уникальный)
- PasswordHash
- Username (никнейм)
- AvatarURL (опционально)
- Rating (float64) -- средний рейтинг пользователя
- RatingCount (int) -- количество оценок, на основе которых считается рейтинг
- CreatedAt, UpdatedAt

#### Сущность Product (товар -- алкогольный напиток)
- ID
- Title (название)
- Description
- Price (decimal)
- VolumeML (объём в мл)
- Strength (крепость %)
- Category (enum: Whiskey, Vodka, Gin, Rum, Tequila, Cognac, Wine, etc.)
- Country, Region (опционально)
- ProducerID --> User.ID
- ImageURL (опционально) -- URL фотографии
- StockQuantity (остаток на складе)
- AverageRating (float64)
- ReviewsCount
- CreatedAt, UpdatedAt

#### Сущность Review (отзыв на товар)
- ID
- ProductID --> Product.ID
- AuthorID --> User.ID
- Rating (1-5)
- Text (опционально)
- CreatedAt, UpdatedAt

#### Сущность Order (заказ)
- ID
- UserID --> User.ID (покупатель)
- Status: enum (Pending, Paid, Processing, Shipped, Completed, Cancelled)
- TotalAmount (decimal)
- CreatedAt, UpdatedAt

#### Сущность CartItem (элемент корзины)
- ID
- UserID --> User.ID (пользователь, у которого товар в корзине)
- ProductID --> Product.ID (товар в корзине)
- Quantity (int) -- количество единиц данного товара
- CreatedAt, UpdatedAt

#### Ключевые связи
- User 1 --> N Product (один производитель может выставлять много товаров)
- Product 1 --> N Review
- User 1 --> N Review (один покупатель оставляет много отзывов)
- User 1 --> N Order
- User 1 --> N CartItem (один пользователь может иметь много элементов в корзине)
- Product 1 --> N CartItem (один товар может быть в корзинах у разных пользователей)

### Запуск
Чтобы запустить сайт, необходимо из директории `main project/spirit shop` запустить скрипты

```
npm install
npm run start
```

Также в директории `main project/spirit-shop-backend` поднять докер с базой данных и запустить миграции:

```
docker compose up -d db
docker compose up -d migration
```

И запустить сам бэкэнд, перед этим установив зависимости:
```
go mod tidy
go run cmd/app/main.go
```

Сайт будет доступен на `localhost:3000`, бэкэнд на `localhost:8080`

Для запуска отминки запустить
```
go mod tidy
go run cmd/admin/admin.go
```
Админка будет доступна на `localhost:8090`
