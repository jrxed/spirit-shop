import React, { useContext, useState, useEffect } from 'react';
import { getProductById, createOrder } from '../api';
import { CartContext } from './CartContext';
import { useAuth } from './AuthContext';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, refetchCart } = useContext(CartContext);
  const { user } = useAuth();
  const [products, setProducts] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadCart() {
      await refetchCart();
      setLoading(false);
    }
    loadCart();
  }, [refetchCart]);

  useEffect(() => {
    async function loadProducts() {
      try {
        const prodPromises = cart.map(item => getProductById(item.productId).then(prod => ({ [item.productId]: prod })));
        const prods = await Promise.all(prodPromises);
        setProducts(prods.reduce((acc, p) => ({ ...acc, ...p }), {}));
      } catch (err) {
        setError('Failed to load products in cart');
      }
    }
    loadProducts();
  }, [cart]);

  const subtotal = cart.reduce((sum, item) => {
    const product = products[item.productId];
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  const tax = subtotal * 0.08;
  const shipping = 0;
  const total = subtotal + tax + shipping;

  const handleCheckout = async () => {
    if (!user) return;
    await createOrder({ user_id: user.id });
    await refetchCart();
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="container">
      <h1>Shopping Cart</h1>
      <div className="cart-container">
        <div className="cart-items">
          {cart !== null && cart.map((item) => {
            const product = products[item.productId];
            if (!product) return null;
            return (
              <div key={item.productId} className="cart-item">
                <div className="cart-item-image-wrapper">
                  <img src={product.image_url} alt={product.title} className="cart-item-image" />
                </div>
                <div className="cart-item-info">
                  <div className="cart-item-name">{product.title}</div>
                  <div className="cart-item-category">{product.category}</div>
                  <div className="cart-item-abv">{product.strength}% ABV · {product.volume_ml}ml</div>
                  <div className="cart-item-unit-price">${product.price}</div>
                </div>
                <div className="cart-item-controls">
                  <div className="quantity-selector">
                    <button onClick={() => updateQuantity(item.productId, item.quantity - 1)} disabled={item.quantity <= 1}>-</button>
                    <span className="quantity-value">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.productId, item.quantity + 1)} disabled={item.quantity >= product.stock_quantity}>+</button>
                  </div>
                  <div className="cart-item-total-price">${(product.price * item.quantity).toFixed(2)}</div>
                  <button className="remove-button" onClick={() => removeFromCart(item.productId)}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M3 6h18"></path>
                      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                      <line x1="10" y1="11" x2="10" y2="17"></line>
                      <line x1="14" y1="11" x2="14" y2="17"></line>
                    </svg>
                  </button>
                </div>
              </div>
            );
          })}
          {(cart === null || cart.length === 0) && <p>Your cart is empty.</p>}
        </div>
        <div className="order-summary">
          <h3>Order Summary</h3>
          <div>Subtotal ({cart.reduce((sum, item) => sum + item.quantity, 0)} items): ${subtotal.toFixed(2)}</div>
          <div>Tax: ${tax.toFixed(2)}</div>
          <div>Shipping: Free</div>
          <div>Total: ${total.toFixed(2)}</div>
          <button className="proceed-button" onClick={handleCheckout}>Proceed to Checkout</button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
