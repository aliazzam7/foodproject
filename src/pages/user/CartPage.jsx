
/*code updated  */
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
      try {
        const parsed = JSON.parse(storedCart);
        const items = parsed.products ?? parsed; // fallback if products not wrapped
        setCartItems(items);
        calculateTotal(items);
      } catch (err) {
        console.error('Error parsing cart:', err);
      }
    }
  }, []);

  const calculateTotal = (items) => {
    const total = items.reduce((sum, item) => {
      const price = item.finalPrice ?? item.price ?? 0;
      return sum + price * item.quantity;
    }, 0);
    setTotalPrice(total);
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    const updatedItems = cartItems.map(item =>
      item.product_id === id ? { ...item, quantity: newQuantity } : item
    );
    setCartItems(updatedItems);
    localStorage.setItem('cart', JSON.stringify({ products: updatedItems }));
    calculateTotal(updatedItems);
  };

  const removeItem = (id) => {
    const updatedItems = cartItems.filter(item => item.product_id !== id);
    setCartItems(updatedItems);
    localStorage.setItem('cart', JSON.stringify({ products: updatedItems }));
    calculateTotal(updatedItems);
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    navigate('/checkout');
  };

  return (
    <div className="cart-page container py-4">
      <div className="cart-header mb-4">
        <h1>Your Cart</h1>
        <p>{cartItems.length > 0 ? `${cartItems.length} item(s) in your cart` : 'Your cart is empty'}</p>
      </div>

      {cartItems.length > 0 ? (
        <div className="row">
          {/* Cart Items */}
          <div className="col-md-8">
            {cartItems.map(item => (
              <div className="cart-item d-flex p-3 border rounded mb-4 align-items-start">
                <img
                  src={item.image || "/assets/images/default.jpg"}
                  alt={item.name}
                  className="rounded"
                  style={{ width: "100px", height: "100px", objectFit: "cover", marginRight: "20px" }}
                />

                <div className="flex-grow-1">
                  <h5 className="mb-1">{item.name}</h5>

                  {item.options?.length > 0 && (
                    <ul className="mb-2">
                      {item.options.map((opt, i) => (
                        <li key={i} style={{ fontSize: "14px" }}>
                          {opt.name}: {opt.choice} {opt.price !== 0 && `(+${opt.price.toFixed(2)})`}
                        </li>
                      ))}
                    </ul>
                  )}

                  <p className="mb-1"><strong>Price:</strong> ${item.finalPrice?.toFixed(2) ?? item.price?.toFixed(2)}</p>

                  <div className="d-flex align-items-center gap-2">
                    <button className="btn btn-sm btn-outline-secondary" onClick={() => updateQuantity(item.product_id, item.quantity - 1)}>-</button>
                    <span>{item.quantity}</span>
                    <button className="btn btn-sm btn-outline-secondary" onClick={() => updateQuantity(item.product_id, item.quantity + 1)}>+</button>
                  </div>
                </div>

                <div className="text-end" style={{ marginLeft: "auto" }}>
                  <h6 className="text-danger fw-bold">Total: ${(item.quantity * (item.finalPrice ?? item.price)).toFixed(2)}</h6>
                  <button className="btn btn-sm btn-outline-danger mt-2" onClick={() => removeItem(item.product_id)}>
                    <i className="fa fa-trash"></i> Remove
                  </button>
                </div>
              </div>

            ))}
          </div>

          {/* Order Summary */}
          <div className="col-md-4 cart-summary-total">
            <div className="cart-summary border rounded p-3">
              <h4>Order Summary</h4>
              <div className="summary-row d-flex justify-content-between">
                <span>Subtotal:</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="summary-row d-flex justify-content-between">
                <span>Delivery Fee:</span>
                <span>$3.99</span>
              </div>
              <div className="summary-row d-flex justify-content-between">
                <span>Tax (8%):</span>
                <span>${(totalPrice * 0.08).toFixed(2)}</span>
              </div>
              <hr />
              <div className="summary-row d-flex justify-content-between fw-bold">
                <span>Total:</span>
                <span>${(totalPrice + 3.99 + (totalPrice * 0.08)).toFixed(2)}</span>
              </div>

              <button className="btn btn-primary w-100 mt-3" onClick={handleCheckout}>
                Proceed to Checkout
              </button>
              <Link to="/" className="btn btn-link w-100 mt-2">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center my-5">
          <i className="fa fa-shopping-cart fa-3x mb-3"></i>
          <h3>Your cart is empty</h3>
          <p>Looks like you haven't added anything yet.</p>
          <Link to="/" className="btn btn-primary">
            Browse Restaurants
          </Link>
        </div>
      )}
    </div>
  );
};

export default CartPage;
