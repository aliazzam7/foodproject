import React, { useState, useRef, useEffect } from 'react';

const FoodItemCard = ({ item, addToCart, isLoggedIn }) => {
  const [showCustomizeModal, setShowCustomizeModal] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [customizations, setCustomizations] = useState({});
  const cardRef = useRef(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          cardRef.current.classList.add('visible');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );
    
    if (cardRef.current) {
      observer.observe(cardRef.current);
    }
    
    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);
  
  const openCustomizeModal = () => {
    setShowCustomizeModal(true);
  };
  
  const closeCustomizeModal = () => {
    setShowCustomizeModal(false);
  };
  
  const handleAddToCart = () => {
    if (!isLoggedIn) {
      alert("Please log in to add items to your cart");
      return;
    }
    
    const itemToAdd = {
      ...item,
      quantity,
      customizations: Object.keys(customizations).length > 0 ? customizations : null
    };
    
    addToCart(itemToAdd);
    setQuantity(1);
    setCustomizations({});
    closeCustomizeModal();
  };
  
  const handleQuantityChange = (amount) => {
    const newQuantity = quantity + amount;
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };
  
  const handleCustomizationChange = (category, option) => {
    setCustomizations({
      ...customizations,
      [category]: option
    });
  };
  
  return (
    <>
      <div 
        ref={cardRef} 
        className="food-item-card animate-on-scroll slide-from-bottom"
      >
        <img src={item.image} alt={item.name} className="food-item-img" />
        <div className="food-item-content">
          <div className="food-item-header">
            <h3 className="food-item-title">{item.name}</h3>
            <span className="food-item-price">${item.price.toFixed(2)}</span>
          </div>
          <p className="food-item-desc">{item.description}</p>
          <div className="food-item-actions">
            <button className="customize-btn" onClick={openCustomizeModal}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3"></circle>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
              </svg>
              Customize
            </button>
            <button 
              className="btn btn-primary add-to-cart-btn"
              onClick={isLoggedIn ? handleAddToCart : () => alert("Please log in to add items to your cart")}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 20a1 1 0 1 0 0 2 1 1 0 1 0 0-2z" />
                <path d="M20 20a1 1 0 1 0 0 2 1 1 0 1 0 0-2z" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              Add
            </button>
          </div>
        </div>
      </div>
      
      {/* Customize Modal */}
      {showCustomizeModal && (
        <div className="modal-backdrop" onClick={closeCustomizeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeCustomizeModal}>×</button>
            <h2 className="modal-title">Customize {item.name}</h2>
            
            {item.customizationOptions && (
              <div className="customize-options">
                {Object.entries(item.customizationOptions).map(([category, options]) => (
                  <div className="option-group" key={category}>
                    <h4 className="option-title">{category}</h4>
                    <div className="option-choices">
                      {options.map(option => (
                        <label className="option-choice" key={option}>
                          <input
                            type="radio"
                            name={category}
                            value={option}
                            checked={customizations[category] === option}
                            onChange={() => handleCustomizationChange(category, option)}
                          />
                          {option}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            <div className="quantity-control">
              <button 
                className="qty-btn" 
                onClick={() => handleQuantityChange(-1)}
                disabled={quantity <= 1}
              >
                -
              </button>
              <span className="qty-value">{quantity}</span>
              <button 
                className="qty-btn" 
                onClick={() => handleQuantityChange(1)}
              >
                +
              </button>
            </div>
            
            <button 
              className="btn btn-primary" 
              onClick={handleAddToCart}
            >
              Add to Cart - ${(item.price * quantity).toFixed(2)}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default FoodItemCard;