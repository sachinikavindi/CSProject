import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, AlertTriangle, CheckCircle, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
  const {
    cartItems,
    notifications,
    updateQuantity,
    removeItem,
    clearCart,
    removeOutOfStockItems,
    validateCart,
    getCartTotals,
    showNotification
  } = useCart();

  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [checkoutData, setCheckoutData] = useState({
    name: '',
    address: '',
    postalCode: '',
    paymentMethod: '',
    mobileNumber: ''
  });

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-LK', {
      style: 'currency',
      currency: 'LKR',
      minimumFractionDigits: 2
    }).format(price);
  };

  const { subtotal, shipping, total } = getCartTotals();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCheckoutData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    
    // Validate form
    if (!checkoutData.name || !checkoutData.address || !checkoutData.postalCode || 
        !checkoutData.paymentMethod || !checkoutData.mobileNumber) {
      showNotification('Please fill in all required fields', 'error');
      return;
    }

    // Process checkout
    showNotification('Order placed successfully! Thank you for your purchase.', 'success');
    
    // Reset form and close
    setCheckoutData({
      name: '',
      address: '',
      postalCode: '',
      paymentMethod: '',
      mobileNumber: ''
    });
    setShowCheckoutForm(false);
    
    // Clear cart after successful order
    clearCart();
  };

  const handleCheckoutClick = () => {
    if (cartItems.length === 0) {
      showNotification('Your cart is empty', 'warning');
      return;
    }
    setShowCheckoutForm(true);
  };

  return (
    <div className="cart-page">
      <div className="container">
        {/* Notification System */}
        {notifications.length > 0 && (
          <div className="notifications-container">
            {notifications.map(notification => (
              <div key={notification.id} className={`notification notification-${notification.type}`}>
                <div className="notification-icon">
                  {notification.type === 'success' && <CheckCircle />}
                  {notification.type === 'error' && <AlertTriangle />}
                  {notification.type === 'warning' && <AlertTriangle />}
                  {notification.type === 'info' && <CheckCircle />}
                </div>
                <span className="notification-message">{notification.message}</span>
              </div>
            ))}
          </div>
        )}

        <div className="page-header">
          <h1>Shopping Cart</h1>
          <p>Review your items and proceed to checkout</p>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <ShoppingBag className="empty-icon" />
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added any items to your cart yet.</p>
            <Link to="/products" className="btn btn-primary">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="cart-content">
            <div className="cart-items">
              <div className="cart-header">
                <div className="cart-header-content">
                  <h2>Cart Items ({cartItems.length})</h2>
                  <div className="cart-actions">
                    <button 
                      onClick={validateCart}
                      className="btn btn-outline btn-sm"
                      title="Validate cart items"
                    >
                      <CheckCircle size={16} />
                      Validate
                    </button>
                    <button 
                      onClick={removeOutOfStockItems}
                      className="btn btn-outline btn-sm"
                      title="Remove out-of-stock items"
                    >
                      <AlertTriangle size={16} />
                      Remove Out of Stock
                    </button>
                    <button 
                      onClick={clearCart}
                      disabled={cartItems.length === 0}
                      className="btn btn-danger btn-sm"
                      title="Clear entire cart"
                    >
                      <Trash2 size={16} />
                      Clear Cart
                    </button>
                  </div>
                </div>
              </div>

              {cartItems.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="item-image">
                    <img src={item.image} alt={item.name} />
                  </div>

                  <div className="item-details">
                    <h3 className="item-name">{item.name}</h3>
                    <div className="item-price">{formatPrice(item.price)}</div>
                    <div className={`item-stock ${item.inStock ? 'in-stock' : 'out-of-stock'}`}>
                      {item.inStock ? 'In Stock' : 'Out of Stock'}
                    </div>
                  </div>

                  <div className="item-quantity">
                    <label>Quantity:</label>
                    <div className="quantity-controls">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        disabled={item.quantity <= 1}
                        className="quantity-btn"
                      >
                        <Minus />
                      </button>
                      <span className="quantity-value">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        disabled={!item.inStock}
                        className="quantity-btn"
                      >
                        <Plus />
                      </button>
                    </div>
                  </div>

                  <div className="item-total">
                    <div className="total-price">
                      {formatPrice(item.price * item.quantity)}
                    </div>
                  </div>

                  <div className="item-actions">
                    <button
                      onClick={() => removeItem(item.id)}
                      className="remove-btn"
                      title="Remove item"
                    >
                      <Trash2 />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <div className="summary-card">
                <h3>Order Summary</h3>
                
                <div className="summary-row">
                  <span>Subtotal:</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                
                <div className="summary-row">
                  <span>Shipping:</span>
                  <span>
                    {shipping === 0 ? 'Free' : formatPrice(shipping)}
                  </span>
                </div>
                
                {shipping === 0 && (
                  <div className="free-shipping">
                    🎉 You qualify for free shipping!
                  </div>
                )}
                
                <div className="summary-row total">
                  <span>Total:</span>
                  <span>{formatPrice(total)}</span>
                </div>

                <div className="checkout-actions">
                  <button 
                    className="btn btn-primary checkout-btn"
                    onClick={handleCheckoutClick}
                  >
                    Proceed to Checkout
                  </button>
                  <Link to="/products" className="btn btn-outline">
                    Continue Shopping
                  </Link>
                </div>

                <div className="payment-methods">
                  <h4>We Accept:</h4>
                  <div className="payment-icons">
                    <span>💳</span>
                    <span>🏦</span>
                    <span>📱</span>
                    <span>💰</span>
                  </div>
                </div>

                <div className="security-info">
                  <p>🔒 Secure checkout with SSL encryption</p>
                  <p>📦 Free returns within 30 days</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Checkout Form Modal */}
        {showCheckoutForm && (
          <div className="checkout-modal-overlay">
            <div className="checkout-modal">
              <div className="checkout-header">
                <h2>Checkout Information</h2>
                <button 
                  className="close-btn"
                  onClick={() => setShowCheckoutForm(false)}
                >
                  <X />
                </button>
              </div>

              <form onSubmit={handleCheckoutSubmit} className="checkout-form">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={checkoutData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="address">Address *</label>
                  <textarea
                    id="address"
                    name="address"
                    value={checkoutData.address}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your complete address"
                    rows="3"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="postalCode">Postal Code *</label>
                  <input
                    type="text"
                    id="postalCode"
                    name="postalCode"
                    value={checkoutData.postalCode}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter postal code"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="mobileNumber">Mobile Phone Number *</label>
                  <input
                    type="tel"
                    id="mobileNumber"
                    name="mobileNumber"
                    value={checkoutData.mobileNumber}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your mobile number"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="paymentMethod">Payment Method *</label>
                  <select
                    id="paymentMethod"
                    name="paymentMethod"
                    value={checkoutData.paymentMethod}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select payment method</option>
                    <option value="cash-on-delivery">Cash on Delivery</option>
                    <option value="bank-transfer">Bank Transfer</option>
                    <option value="digital-banking">Digital Banking</option>
                    <option value="credit-card">Credit Card</option>
                  </select>
                </div>

                <div className="order-summary">
                  <h3>Order Summary</h3>
                  <div className="summary-row">
                    <span>Subtotal:</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="summary-row">
                    <span>Shipping:</span>
                    <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                  </div>
                  <div className="summary-row total">
                    <span>Total:</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>

                <div className="form-actions">
                  <button type="button" className="btn btn-outline" onClick={() => setShowCheckoutForm(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Submit Order
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
