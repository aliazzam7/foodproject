import React from 'react';

const CartItem = ({ item, updateQuantity, removeFromCart }) => {
  const handleQuantityChange = (amount) => {
    updateQuantity(item.id, item.quantity + amount);
  };

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} className="cart-item-img" />
      <div className="cart-item-details">
        <div className="cart-item-header">
          <h3 className="cart-item-title">{item.name}</h3>
          <span className="cart-item-price">${(item.price * item.quantity).toFixed(2)}</span>
        </div>
        
        {item.customizations && Object.keys(item.customizations).length > 0 && (
          <div className="cart-item-customization">
            {Object.entries(item.customizations).map(([category, option]) => (
              <p key={category}>{category}: {option}</p>
            ))}
          </div>
        )}
        
        <div className="cart-item-actions">
          <div className="quantity-control">
            <button 
              className="qty-btn" 
              onClick={() => handleQuantityChange(-1)}
            >
              -
            </button>
            <span className="qty-value">{item.quantity}</span>
            <button 
              className="qty-btn" 
              onClick={() => handleQuantityChange(1)}
            >
              +
            </button>
          </div>
          
          <button 
            className="remove-btn"
            onClick={() => removeFromCart(item.id)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;