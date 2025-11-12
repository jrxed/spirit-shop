import React, { useContext } from 'react';
import { CartContext } from './CartContext';
import { productsData } from '../data';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart } = useContext(CartContext);

  const getProduct = (id) => productsData.find((p) => p.id === id);

  const subtotal = cart.reduce((sum, item) => {
    const product = getProduct(item.productId);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  const tax = subtotal * 0.08;
  const shipping = 0;
  const total = subtotal + tax + shipping;

  return (
    <div className="container">
      <h1>Shopping Cart</h1>
      <div className="cart-container">
        <div className="cart-items">
          {cart.map((item) => {
            const product = getProduct(item.productId);
            if (!product) return null;
            return (
              <div key={item.productId} className="cart-item">
                <div className="cart-item-image-wrapper">
                  <img src={product.image} alt={product.name} className="cart-item-image" />
                </div>
                <div className="cart-item-info">
                  <div className="cart-item-name">{product.name}</div>
                  <div className="cart-item-category">{product.category}</div>
                  <div className="cart-item-abv">{product.abv}</div>
                  <div className="cart-item-unit-price">${product.price}</div>
                </div>
                <div className="cart-item-controls">
                  <div className="quantity-selector">
                    <button onClick={() => updateQuantity(item.productId, item.quantity - 1)}>-</button>
                    <span className="quantity-value">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.productId, item.quantity + 1)}>+</button>
                  </div>
                  <div className="cart-item-total-price">${(product.price * item.quantity).toFixed(2)}</div>
                  <button className="remove-button" onClick={() => removeFromCart(item.productId)}></button>
                </div>
              </div>
            );
          })}
          {cart.length === 0 && <p>Your cart is empty.</p>}
        </div>
        <div className="order-summary">
          <h3>Order Summary</h3>
          <div>Subtotal ({cart.reduce((sum, item) => sum + item.quantity, 0)} items): ${subtotal.toFixed(2)}</div>
          <div>Tax: ${tax.toFixed(2)}</div>
          <div>Shipping: Free</div>
          <div>Total: ${total.toFixed(2)}</div>
          <button className="proceed-button">Proceed to Checkout</button>
        </div>
      </div>
    </div>
  );
};

export default Cart;