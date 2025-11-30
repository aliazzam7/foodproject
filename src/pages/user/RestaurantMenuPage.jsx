import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const RestaurantMenuPage = ({ isLoggedIn }) => {
  const { restaurantId } = useParams();
  const navigate = useNavigate();

  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [customizing, setCustomizing] = useState(null);

  useEffect(() => {
    const fetchMenuData = async () => {
      try {
        const response = await fetch(`http://127.0.0.1:8000/api/restaurant/${restaurantId}/menu`);
        const data = await response.json();
        // console.log(data.restaurant.id);
        const restaurantInfo = {
          id: restaurantId,
          name: data.restaurant.name,
          banner: data.restaurant.image,
          logo: data.restaurant.image,
          description: data.restaurant.description,
          rating: data.restaurant.rating,
          reviews: 230,
          deliveryTime: "30-45 min",
          deliveryFee: 2.99,
          minOrder: 10.0
        };

        setRestaurant(restaurantInfo);
        setMenuItems(data.products);
        setCategories(data.categories);
      } catch (err) {
        console.error("Failed to load restaurant menu", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMenuData();
  }, [restaurantId]);
  useEffect(() => {
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
      try {
        const parsedCart = JSON.parse(storedCart);
        setCart(parsedCart.products ?? parsedCart); // Support both formats
      } catch (err) {
        console.error('Error parsing cart from localStorage:', err);
      }
    }
  }, []);

  const saveCart = (updatedCart) => {
    console.log(updatedCart);
    setCart(updatedCart);

    const cartData = {
      restaurant_id: restaurantId,
      products: updatedCart
    };

    localStorage.setItem('cart', JSON.stringify(cartData));
  };



  const handleAddToCart = (item) => {
    if (!isLoggedIn) {
      // Redirect to login page if not logged in
      alert('Please log in to add items to your cart');
      navigate('/login');
      return;
    }

    if (item.customizable) {
      setCustomizing({
        ...item,
        image: item.image,
        selectedOptions: item.options.map(option => ({
          name: option.name,
          selected: option.defaultValue || (option.multiple ? [] : '')
        }))
      });
    } else {
      // Add directly to cart if not customizable
      saveCart([...cart, {
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: 1,
        options: [],
        image: item.image
      }]);

      // Show cart after adding item
      setShowCart(true);
    }
  };

  const handleAddCustomizedItem = () => {
    if (!customizing) return;

    if (typeof customizing.price !== 'number') {
      alert('Error: Base price is missing. Please try again later.');
      return;
    }

    let totalPrice = customizing.price;
    const selectedOptions = [];

    customizing.selectedOptions.forEach((selected, index) => {
      const option = customizing.options[index];

      if (option.multiple && Array.isArray(selected.selected)) {
        selected.selected.forEach(choiceName => {
          const choice = option.choices.find(c => c.name === choiceName);
          if (choice) {
            totalPrice += choice.price;
            selectedOptions.push({
              name: option.name,
              choice: choice.name,
              price: choice.price
            });
          }
        });
      } else {
        const choice = option.choices.find(c => c.name === selected.selected);
        if (choice) {
          totalPrice += choice.price;
          selectedOptions.push({
            name: option.name,
            choice: choice.name,
            price: choice.price
          });
        }
      }
    });

    const newItem = {
      product_id: customizing.id,
      name: customizing.name,
      basePrice: customizing.price,
      finalPrice: totalPrice,
      quantity: 1,
      options: selectedOptions,
      image: customizing.image
    };

    // ✅ Check if an identical item already exists in the cart
    const existingIndex = cart.findIndex(item =>
      item.product_id === newItem.product_id &&
      JSON.stringify(item.options) === JSON.stringify(newItem.options)
    );

    let updatedCart;
    if (existingIndex !== -1) {
      // Increment quantity if same product and same customization
      updatedCart = [...cart];
      updatedCart[existingIndex].quantity += 1;
    } else {
      // Otherwise, add new item
      updatedCart = [...cart, newItem];
    }

    // Save and update UI
    saveCart(updatedCart);
    setCustomizing(null);
    setShowCart(true);
  };




  const handleCustomizationChange = (optionIndex, value) => {
    if (!customizing) return;

    const updatedOptions = [...customizing.selectedOptions];
    const option = customizing.options[optionIndex];

    if (option.multiple) {
      // Handle multiple selections (checkboxes)
      const currentSelections = Array.isArray(updatedOptions[optionIndex].selected)
        ? [...updatedOptions[optionIndex].selected]
        : [];

      if (currentSelections.includes(value)) {
        // Remove if already selected
        updatedOptions[optionIndex].selected = currentSelections.filter(item => item !== value);
      } else {
        // Add if not already selected
        updatedOptions[optionIndex].selected = [...currentSelections, value];
      }
    } else {
      // Handle single selection (radio/select)
      updatedOptions[optionIndex].selected = value;
    }

    setCustomizing({
      ...customizing,
      selectedOptions: updatedOptions
    });
  };

  const handleRemoveItem = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    saveCart(newCart);
  };

  const handleUpdateQuantity = (index, newQuantity) => {
    if (newQuantity < 1) return;

    const newCart = [...cart];
    newCart[index].quantity = newQuantity;
    saveCart(newCart);
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('Your cart is empty');
      return;
    }

    // Navigate to checkout page
    navigate('/checkout');
  };

  const calculateCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const filterMenuItems = () => {
    if (activeCategory === 'all') {
      return menuItems;
    }
    return menuItems.filter(item => item.category === activeCategory);
  };

  if (loading) {
    return (
      <div className="restaurant-menu-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading restaurant menu...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="restaurant-menu-page">
      {/* New Restaurant Header Card Design */}
      <div className="restaurant-header-section" style={{
        padding: '2rem',
        background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
        minHeight: '300px'
      }}>
        <div className="restaurant-card" style={{
          maxWidth: '1200px',
          margin: '0 auto',
          background: 'white',
          borderRadius: '20px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'row',
          minHeight: '250px'
        }}>
          {/* Restaurant Image Section */}
          <div className="restaurant-image-section" style={{
            flex: '0 0 40%',
            position: 'relative',
            background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)'
          }}>
            {restaurant?.banner ? (
              <img 
                src={restaurant.banner} 
                alt={restaurant.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
            ) : (
              <div style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '4rem'
              }}>
                <i className="fas fa-utensils"></i>
              </div>
            )}
            
            {/* Floating Logo */}
            <div className="floating-logo" style={{
              position: 'absolute',
              bottom: '-25px',
              left: '30px',
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'white',
              border: '4px solid white',
              boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden'
            }}>
              {restaurant?.logo ? (
                <img 
                  src={restaurant.logo} 
                  alt={`${restaurant.name} Logo`}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
              ) : (
                <i className="fas fa-pizza-slice" style={{ fontSize: '2rem', color: '#667eea' }}></i>
              )}
            </div>
          </div>

          {/* Restaurant Details Section */}
          <div className="restaurant-details-section" style={{
            flex: '1',
            padding: '2rem 2rem 2rem 4rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center'
          }}>
            <div className="restaurant-header-content">
              <h1 style={{
                margin: '0 0 0.5rem 0',
                fontSize: '2.5rem',
                fontWeight: '700',
                color: '#2d3748',
                letterSpacing: '-0.025em'
              }}>
                {restaurant.name}
              </h1>
              
              <p style={{
                margin: '0 0 1.5rem 0',
                fontSize: '1.1rem',
                color: '#718096',
                lineHeight: '1.6'
              }}>
                {restaurant.description}
              </p>

              {/* Restaurant Meta Info */}
              <div className="restaurant-meta-grid" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '1rem'
              }}>
                <div className="meta-item" style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.75rem',
                  background: '#f7fafc',
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0'
                }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    background: 'linear-gradient(135deg, #ffd89b 0%, #19547b 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white'
                  }}>
                    <i className="fas fa-star" style={{ fontSize: '14px' }}></i>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.875rem', fontWeight: '600', color: '#2d3748' }}>
                      {restaurant.rating}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#718096' }}>Rating</div>
                  </div>
                </div>

                <div className="meta-item" style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.75rem',
                  background: '#f7fafc',
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0'
                }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white'
                  }}>
                    <i className="fas fa-clock" style={{ fontSize: '14px' }}></i>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.875rem', fontWeight: '600', color: '#2d3748' }}>
                      {restaurant.deliveryTime}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#718096' }}>Delivery</div>
                  </div>
                </div>

                <div className="meta-item" style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.75rem',
                  background: '#f7fafc',
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0'
                }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white'
                  }}>
                    <i className="fas fa-truck" style={{ fontSize: '14px' }}></i>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.875rem', fontWeight: '600', color: '#2d3748' }}>
                      ${restaurant.deliveryFee.toFixed(2)}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#718096' }}>Delivery Fee</div>
                  </div>
                </div>

                <div className="meta-item" style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.75rem',
                  background: '#f7fafc',
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0'
                }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white'
                  }}>
                    <i className="fas fa-dollar-sign" style={{ fontSize: '14px' }}></i>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.875rem', fontWeight: '600', color: '#2d3748' }}>
                      ${restaurant.minOrder.toFixed(2)}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#718096' }}>Min. Order</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Categories */}
      <div className="menu-categories">
        {categories.map(category => (
          <button
            key={category}
            className={`category-btn ${activeCategory === category ? 'active' : ''}`}
            onClick={() => setActiveCategory(category)}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      {/* Menu Items */}
      <div className="menu-items-container">
        {filterMenuItems().map(item => (
          <div key={item.id} className="menu-item-card">
  <div className="item-image-container">
    {item?.image ? (
      <img src={item.image} alt={item.name} className="item-image" />
    ) : (
      <div className="placeholder-image">
        <i className={`fas fa-${item.category === 'pizzas' ? 'pizza-slice' :
          item.category === 'beverages' ? 'glass' :
            item.category === 'desserts' ? 'birthday-cake' :
              item.category === 'sides' ? 'bread-slice' :
                item.category === 'salads' ? 'leaf' : 'utensils'}`}></i>
      </div>
    )}
  </div>
           <div className="item-details">
    <h3 className="item-name">{item.name}</h3>
    <p className="item-description">{item.description}</p>
    <div className="item-price">${(item.price ?? 0).toFixed(2)}</div>
    <button
      className="btn btn-add-to-cart"
      onClick={() => handleAddToCart(item)}
    >
      Add to Cart
    </button>
  </div>
</div>
        ))}
      </div>

      {/* Floating Cart Icon */}
      <div className="cart-icon" onClick={() => setShowCart(!showCart)}>
        <i className="fas fa-shopping-cart"></i>
        {cart.length > 0 && (
          <span className="cart-badge">
            {cart.reduce((sum, item) => sum + (item.quantity ?? 1), 0)}
          </span>
        )}
      </div>



      {/* Cart Sidebar */}
      {showCart && (
        <div className="cart-sidebar">
          <div className="cart-header">
            <h2>Your Cart</h2>
            <button className="btn-close" onClick={() => setShowCart(false)}>
              <i className="fas fa-times"></i>
            </button>
          </div>

          {cart.length === 0 ? (
            <div className="empty-cart">
              <i className="fas fa-shopping-cart"></i>
              <p>Your cart is empty</p>
              <button
                className="btn btn-primary"
                onClick={() => setShowCart(false)}
              >
                Start Ordering
              </button>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cart.map((item, index) => (
                  <div key={index} className="cart-item">
                    <div className="item-info">
                      <h4>{item.name}</h4>
                      {item.options.length > 0 && (
                        <div className="item-options">
                          {item.options.map((opt, i) => (
                            <span key={i} className="option-tag">
                              {opt.option}: {opt.choice}
                              {opt.price !== 0 && (
                                <span className="option-price">
                                  ({opt.price > 0 ? `+${(opt.price ?? 0).toFixed(2)}` : `${(opt.price ?? 0).toFixed(2)}`})
                                </span>
                              )}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="item-price">${(item.price ?? 0).toFixed(2)}</div>
                    </div>
                    <div className="item-actions">
                      <div className="quantity-control">
                        <button
                          className="btn-quantity"
                          onClick={() => handleUpdateQuantity(index, item.quantity - 1)}
                        >
                          -
                        </button>
                        <span className="quantity">{item.quantity}</span>
                        <button
                          className="btn-quantity"
                          onClick={() => handleUpdateQuantity(index, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      <button
                        className="btn-remove"
                        onClick={() => handleRemoveItem(index)}
                      >
                        <i className="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-footer">
                <div className="cart-total">
                  <span>Total:</span>
                  <span>${calculateCartTotal().toFixed(2)}</span>
                </div>
                <button
                  className="btn btn-primary btn-checkout"
                  onClick={handleCheckout}
                >
                  Proceed to Checkout
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Customization Modal */}
      {customizing && (
        <div className="customization-modal">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Customize Your {customizing.name}</h2>
              <button
                className="btn-close"
                onClick={() => setCustomizing(null)}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            {customizing.image && (
              <div className="modal-image-preview">
                <img src={customizing.image} alt={customizing.name} style={{ width: '50%', borderRadius: '12px', marginBottom: '1rem' }} />
              </div>
            )}
            <div className="modal-body">
              {customizing.options.map((option, optionIndex) => (
                <div key={optionIndex} className="customization-option">
                  <h3>{option.name} {option.required && <span className="required">*</span>}</h3>
                  <div className="option-choices">
                    {option.multiple ? (
                      // Checkboxes for multiple selection
                      option.choices.map((choice, choiceIndex) => {
                        const isSelected = Array.isArray(customizing.selectedOptions[optionIndex].selected) &&
                          customizing.selectedOptions[optionIndex].selected.includes(choice.name);

                        return (
                          <label key={choiceIndex} className="checkbox-label">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => handleCustomizationChange(optionIndex, choice.name)}
                            />
                            <span className="choice-name">{choice.name}</span>
                            {choice.price > 0 && (
                              <span className="choice-price">+${(choice.price ?? 0).toFixed(2)}</span>
                            )}
                            {choice.price < 0 && (
                              <span className="choice-price">${(choice.price ?? 0).toFixed(2)}</span>
                            )}
                          </label>
                        );
                      })
                    ) : (
                      // Radio buttons for single selection
                      option.choices.map((choice, choiceIndex) => (
                        <label key={choiceIndex} className="radio-label">
                          <input
                            type="radio"
                            name={`option-${optionIndex}`}
                            checked={customizing.selectedOptions[optionIndex].selected === choice.name}
                            onChange={() => handleCustomizationChange(optionIndex, choice.name)}
                          />
                          <span className="choice-name">{choice.name}</span>
                          {choice.price > 0 && (
                            <span className="choice-price">+${(choice.price ?? 0).toFixed(2)}</span>
                          )}
                          {choice.price < 0 && (
                            <span className="choice-price">${(choice.price ?? 0).toFixed(2)}</span>
                          )}
                        </label>
                      ))
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="modal-footer">
              <button
                className="btn btn-outline"
                onClick={() => setCustomizing(null)}
              >
                Cancel
              </button>
              <button
                className="btn btn-primary"
                onClick={handleAddCustomizedItem}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RestaurantMenuPage;