export const userData = {
  id: 1,
  name: "Spirit Masters",
  avatar: "SM",
  email: "info@spiritmasters.com",
  location: "Kentucky, USA",
  memberSince: "June 2021",
  rating: 4.7,
  productsSold: 1923,
  productsBought: 0,
  orders: [
    {
      id: "ORD-001",
      date: "2024-09-20",
      items: 2,
      price: 89.99,
      status: "Delivered"
    },
    {
      id: "ORD-002",
      date: "2024-09-15",
      items: 3,
      price: 156.5,
      status: "Delivered"
    },
    {
      id: "ORD-003",
      date: "2024-09-10",
      items: 4,
      price: 234.99,
      status: "Processing"
    }
  ]
};

export const sellers = [
  {
    id: 1,
    name: "Spirit Masters",
    avatar: "SM",
    email: "info@spiritmasters.com",
    location: "Kentucky, USA",
    memberSince: "June 2021",
    rating: 4.7,
    productsSold: 1923,
  },
  {
    id: 2,
    name: "Premium Wines Co.",
    avatar: "PW",
    email: "info@premiumwines.com",
    location: "California, USA",
    memberSince: "March 2020",
    rating: 4.8,
    productsSold: 1500,
  },
  {
    id: 3,
    name: "Hop Culture Brewery",
    avatar: "HC",
    email: "info@hopculture.com",
    location: "Colorado, USA",
    memberSince: "September 2022",
    rating: 4.5,
    productsSold: 800,
  },
];

export const productsData = [
  {
    id: 1,
    category: "Whiskey",
    image: "/img/whiskey.jpg",
    name: "Macallan 18 Year Single Malt",
    description: "Rich and complex Scotch whisky aged for 18 years. Features notes of dried fruits...",
    rating: "⭐ 4.9 (89)",
    abv: "43% ABV · 750ml",
    seller: "🍷 Spirit Masters",
    sellerId: 1,
    price: 459.99,
    ratingValue: 4.9,
    outOfStock: false,
    stock: 10,
    reviews: [
      {
        user: "Wine Enthusiast",
        rating: 5,
        date: "2024-09-15",
        comment: "Exceptional quality and taste. Highly recommended!"
      },
      {
        user: "Connoisseur23",
        rating: 5,
        date: "2024-09-10",
        comment: "Great value for money. Good packaging and delivery."
      },
      {
        user: "Spirit Lover",
        rating: 5,
        date: "2024-09-05",
        comment: "Perfect for special occasions. Outstanding flavor profile."
      }
    ]
  },
  {
    id: 2,
    category: "Wine",
    image: "/img/wine.jpg",
    name: "Château Margaux 2015",
    description: "A legendary Bordeaux wine with exceptional depth and complexity. Note...",
    rating: "⭐ 4.8 (127)",
    abv: "13.5% ABV · 750ml",
    seller: "🍷 Premium Wines Co.",
    sellerId: 2,
    price: 299.99,
    ratingValue: 4.8,
    outOfStock: false,
    stock: 15,
    reviews: []
  },
  {
    id: 3,
    category: "Vodka",
    image: "/img/vodka.jpg",
    name: "Grey Goose Vodka",
    description: "Ultra-premium French vodka distilled from fine French winter wheat. Smooth...",
    rating: "⭐ 4.6 (198)",
    abv: "40% ABV · 750ml",
    seller: "🍷 Spirit Masters",
    sellerId: 1,
    price: 49.99,
    ratingValue: 4.6,
    outOfStock: false,
    stock: 20,
    reviews: []
  },
  {
    id: 4,
    category: "Champagne",
    image: "/img/champagne.jpg",
    name: "Dom Pérignon Vintage 2012",
    description: "Prestigious champagne with fine bubbles and elegant taste. Perfect for celebration...",
    rating: "⭐ 4.7 (156)",
    abv: "12.5% ABV · 750ml",
    seller: "🍷 Premium Wines Co.",
    sellerId: 2,
    price: 189.99,
    ratingValue: 4.7,
    outOfStock: true,
    stock: 0,
    reviews: []
  },
  {
    id: 5,
    category: "Beer",
    image: "/img/beer.jpg",
    name: "Craft IPA Collection",
    description: "A selection of artisanal India Pale Ales featuring hoppy and citrusy flavors from local breweries.",
    rating: "⭐ 4.4 (214)",
    abv: "6.5% ABV · 6 x 330ml",
    seller: "🍷 Hop Culture Brewery",
    sellerId: 3,
    price: 24.99,
    ratingValue: 4.4,
    outOfStock: false,
    stock: 25,
    reviews: []
  }
];