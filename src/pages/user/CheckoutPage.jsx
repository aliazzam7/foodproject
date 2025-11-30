// /*code updated */
// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';

// const CheckoutPage = () => {
//   const navigate = useNavigate();
//   const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

//   useEffect(() => {
//     if (!isLoggedIn) {
//       navigate('/login');
//     }
//   });
//   // Static order summary - this would later be calculated dynamically or retrieved from API
//   const [orderSummary, setOrderSummary] = useState({
//     subtotal: 0,
//     deliveryFee: 3.99,
//     tax: 0,
//     total: 0
//   });

//   // Form input data
//   const [formData, setFormData] = useState({
//     fullName: '',
//     address: '',
//     city: '',
//     state: '',
//     zipCode: '',
//     phone: '',
//     email: '',
//     cardNumber: '',
//     expiryDate: '',
//     cvv: '',
//     nameOnCard: ''
//   });

//   // Static cart data - can be replaced with data from backend or localStorage
//   const [cartItems, setCartItems] = useState([]);

//   // Used to show a loading state during submission
//   const [loading, setLoading] = useState(false);

//   // Validation errors
//   const [errors, setErrors] = useState({});

//   // Simulate fetching cart data on mount
//   useEffect(() => {
//     const storedCart = localStorage.getItem('cart');
//     if (storedCart) {
//       try {
//         const parsed = JSON.parse(storedCart);
//         const items = parsed.products ?? [];

//         // Save to state
//         setCartItems(items);

//         // Simple total calculation
//         const subtotal = items.reduce((sum, item) => {
//           const price = item.finalPrice ?? item.price ?? 0;
//           return sum + price * item.quantity;
//         }, 0);

//         const tax = subtotal * 0.08;
//         const total = subtotal + 3.99 + tax;

//         setOrderSummary({
//           subtotal,
//           deliveryFee: 3.99,
//           tax,
//           total
//         });
//       } catch (err) {
//         console.error('Error parsing cart from localStorage:', err);
//       }
//     }
//   }, []);


//   // Handle input change in form fields
//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });

//     // Clear error when user starts typing again
//     if (errors[name]) {
//       setErrors({ ...errors, [name]: null });
//     }
//   };

//   // Validate the form before submission
//   const validateForm = () => {
//     const newErrors = {};

//     // Basic required fields
//     if (!formData.fullName.trim()) newErrors.fullName = 'Name is required';
//     if (!formData.address.trim()) newErrors.address = 'Address is required';
//     if (!formData.city.trim()) newErrors.city = 'City is required';
//     if (!formData.state.trim()) newErrors.state = 'State is required';
//     if (!formData.zipCode.trim()) newErrors.zipCode = 'ZIP Code is required';
//     if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';

//     // Email validation
//     if (!formData.email.trim()) newErrors.email = 'Email is required';
//     else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';

//     // Payment validation
//     if (!formData.cardNumber.trim()) newErrors.cardNumber = 'Card number is required';
//     else if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, '')))
//       newErrors.cardNumber = 'Card number must be 16 digits';

//     if (!formData.expiryDate.trim()) newErrors.expiryDate = 'Expiry date is required';
//     else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(formData.expiryDate))
//       newErrors.expiryDate = 'Format must be MM/YY';

//     if (!formData.cvv.trim()) newErrors.cvv = 'CVV is required';
//     else if (!/^\d{3,4}$/.test(formData.cvv)) newErrors.cvv = 'CVV must be 3 or 4 digits';

//     if (!formData.nameOnCard.trim()) newErrors.nameOnCard = 'Name on card is required';

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   // Handle final form submission and redirect
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!validateForm()) {
//       window.scrollTo(0, 0);
//       return;
//     }

//     setLoading(true);

//     try {
//       const userId = localStorage.getItem('user_id');
//       // Prepare order payload
//       const payload = {
//         user_id: userId,
//         customer: {
//           fullName: formData.fullName,
//           address: formData.address,
//           city: formData.city,
//           state: formData.state,
//           zipCode: formData.zipCode,
//           phone: formData.phone,
//           email: formData.email
//         },
//         payment: {
//           cardNumber: formData.cardNumber,
//           expiryDate: formData.expiryDate,
//           cvv: formData.cvv,
//           nameOnCard: formData.nameOnCard
//         },
//         cart: cartItems,
//         summary: orderSummary
//       };

//       // Send POST request to your backend
//       const response = await fetch('http://127.0.0.1:8000/api/orders', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json'
//         },
//         body: JSON.stringify(payload)
//       });

//       if (!response.ok) throw new Error('Failed to place order');

//       // ✅ Clear localStorage cart on success
//       localStorage.removeItem('cart');

//       const result = await response.json();

//       // Redirect to rating or success page
//       navigate('/', {
//         state: {
//           orderId: result.order_id ?? 'ORD-' + Math.floor(100000 + Math.random() * 900000),
//           orderTotal: orderSummary.total,
//           items: cartItems
//         }
//       });

//     } catch (error) {
//       setErrors({
//         payment: 'Payment failed or could not connect to server.'
//       });
//       console.error('Order failed:', error);
//       setLoading(false);
//     }
//   };


//   return (
//     <div className="checkout-page">
//       <div className="checkout-container">
//         <h1>Checkout</h1>

//         {/* Global error message (example: payment failed) */}
//         {errors.payment && (
//           <div className="error-message global-error">
//             {errors.payment}
//           </div>
//         )}

//         <div className="checkout-content">
//           {/* Left side: Form */}
//           <div className="checkout-form-container">
//             <form onSubmit={handleSubmit} className="checkout-form">
//               <div className="form-section">
//                 <h2>Delivery Information</h2>

//                 {/* Input fields for personal/delivery info */}
//                 {/* Each input has error display below */}
//                 {/* Full Name */}
//                 <div className="form-group">
//                   <label htmlFor="fullName">Full Name</label>
//                   <input
//                     type="text"
//                     id="fullName"
//                     name="fullName"
//                     value={formData.fullName}
//                     onChange={handleInputChange}
//                     className={errors.fullName ? 'error' : ''}
//                   />
//                   {errors.fullName && <span className="error-text">{errors.fullName}</span>}
//                 </div>

//                 {/* Address */}
//                 <div className="form-group">
//                   <label htmlFor="address">Street Address</label>
//                   <input
//                     type="text"
//                     id="address"
//                     name="address"
//                     value={formData.address}
//                     onChange={handleInputChange}
//                     className={errors.address ? 'error' : ''}
//                   />
//                   {errors.address && <span className="error-text">{errors.address}</span>}
//                 </div>

//                 {/* Row: City, State, Zip */}
//                 <div className="form-row">
//                   <div className="form-group">
//                     <label htmlFor="city">City</label>
//                     <input
//                       type="text"
//                       id="city"
//                       name="city"
//                       value={formData.city}
//                       onChange={handleInputChange}
//                       className={errors.city ? 'error' : ''}
//                     />
//                     {errors.city && <span className="error-text">{errors.city}</span>}
//                   </div>

//                   <div className="form-group">
//                     <label htmlFor="state">State</label>
//                     <input
//                       type="text"
//                       id="state"
//                       name="state"
//                       value={formData.state}
//                       onChange={handleInputChange}
//                       className={errors.state ? 'error' : ''}
//                     />
//                     {errors.state && <span className="error-text">{errors.state}</span>}
//                   </div>

//                   <div className="form-group">
//                     <label htmlFor="zipCode">ZIP Code</label>
//                     <input
//                       type="text"
//                       id="zipCode"
//                       name="zipCode"
//                       value={formData.zipCode}
//                       onChange={handleInputChange}
//                       className={errors.zipCode ? 'error' : ''}
//                     />
//                     {errors.zipCode && <span className="error-text">{errors.zipCode}</span>}
//                   </div>
//                 </div>

//                 {/* Row: Phone and Email */}
//                 <div className="form-row">
//                   <div className="form-group">
//                     <label htmlFor="phone">Phone Number</label>
//                     <input
//                       type="tel"
//                       id="phone"
//                       name="phone"
//                       value={formData.phone}
//                       onChange={handleInputChange}
//                       className={errors.phone ? 'error' : ''}
//                     />
//                     {errors.phone && <span className="error-text">{errors.phone}</span>}
//                   </div>

//                   <div className="form-group">
//                     <label htmlFor="email">Email</label>
//                     <input
//                       type="email"
//                       id="email"
//                       name="email"
//                       value={formData.email}
//                       onChange={handleInputChange}
//                       className={errors.email ? 'error' : ''}
//                     />
//                     {errors.email && <span className="error-text">{errors.email}</span>}
//                   </div>
//                 </div>
//               </div>

//               {/* Payment Info */}
//               <div className="form-section">
//                 <h2>Payment Information</h2>

//                 <div className="form-group">
//                   <label htmlFor="cardNumber">Card Number</label>
//                   <input
//                     type="text"
//                     id="cardNumber"
//                     name="cardNumber"
//                     placeholder="1234 5678 9012 3456"
//                     value={formData.cardNumber}
//                     onChange={handleInputChange}
//                     className={errors.cardNumber ? 'error' : ''}
//                   />
//                   {errors.cardNumber && <span className="error-text">{errors.cardNumber}</span>}
//                 </div>

//                 {/* Expiry and CVV */}
//                 <div className="form-row">
//                   <div className="form-group">
//                     <label htmlFor="expiryDate">Expiry Date</label>
//                     <input
//                       type="text"
//                       id="expiryDate"
//                       name="expiryDate"
//                       placeholder="MM/YY"
//                       value={formData.expiryDate}
//                       onChange={handleInputChange}
//                       className={errors.expiryDate ? 'error' : ''}
//                     />
//                     {errors.expiryDate && <span className="error-text">{errors.expiryDate}</span>}
//                   </div>

//                   <div className="form-group">
//                     <label htmlFor="cvv">CVV</label>
//                     <input
//                       type="text"
//                       id="cvv"
//                       name="cvv"
//                       placeholder="123"
//                       value={formData.cvv}
//                       onChange={handleInputChange}
//                       className={errors.cvv ? 'error' : ''}
//                     />
//                     {errors.cvv && <span className="error-text">{errors.cvv}</span>}
//                   </div>
//                 </div>

//                 <div className="form-group">
//                   <label htmlFor="nameOnCard">Name on Card</label>
//                   <input
//                     type="text"
//                     id="nameOnCard"
//                     name="nameOnCard"
//                     value={formData.nameOnCard}
//                     onChange={handleInputChange}
//                     className={errors.nameOnCard ? 'error' : ''}
//                   />
//                   {errors.nameOnCard && <span className="error-text">{errors.nameOnCard}</span>}
//                 </div>
//               </div>

//               {/* Submit Button */}
//               <button
//                 type="submit"
//                 className="btn btn-primary pay-btn"
//                 disabled={loading}
//               >
//                 {loading ? 'Processing...' : `Pay $${orderSummary.total.toFixed(2)}`}
//               </button>
//             </form>
//           </div>

//           {/* Right side: Order summary */}
//           <div className="order-summary">
//             <h2>Order Summary</h2>

//             <div className="summary-items">
//               {cartItems.map(item => (
//                 <div className="summary-item" key={item.product_id}>
//                   <div className="item-info">
//                     <span>{item.quantity}x</span>
//                     <span>{item.name}</span>
//                   </div>
//                   <div className="item-price">
//                     ${(item.quantity * (item.finalPrice ?? item.price)).toFixed(2)}
//                   </div>
//                 </div>
//               ))}
//             </div>


//             <div className="summary-totals">
//               <div className="summary-row">
//                 <span>Subtotal</span>
//                 <span>${orderSummary.subtotal.toFixed(2)}</span>
//               </div>
//               <div className="summary-row">
//                 <span>Delivery Fee</span>
//                 <span>${orderSummary.deliveryFee.toFixed(2)}</span>
//               </div>
//               <div className="summary-row">
//                 <span>Tax</span>
//                 <span>${orderSummary.tax.toFixed(2)}</span>
//               </div>
//               <div className="summary-row total">
//                 <span>Total</span>
//                 <span>${orderSummary.total.toFixed(2)}</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CheckoutPage;
/* code updated */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
    }
  });

  const [orderSummary, setOrderSummary] = useState({
    subtotal: 0,
    deliveryFee: 3.99,
    tax: 0,
    total: 0
  });

  const [formData, setFormData] = useState({
    fullName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    phone: '',
    email: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    nameOnCard: ''
  });

  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
      try {
        const parsed = JSON.parse(storedCart);
        const items = parsed.products ?? [];

        setCartItems(items);

        const subtotal = items.reduce((sum, item) => {
          const price = item.finalPrice ?? item.price ?? 0;
          return sum + price * item.quantity;
        }, 0);

        const tax = subtotal * 0.08;
        const total = subtotal + 3.99 + tax;

        setOrderSummary({
          subtotal,
          deliveryFee: 3.99,
          tax,
          total
        });
      } catch (err) {
        console.error('Error parsing cart from localStorage:', err);
      }
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (errors[name]) {
      setErrors({ ...errors, [name]: null });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'Name is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';
    if (!formData.zipCode.trim()) newErrors.zipCode = 'ZIP Code is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';

    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';

    if (!formData.cardNumber.trim()) newErrors.cardNumber = 'Card number is required';
    else if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, '')))
      newErrors.cardNumber = 'Card number must be 16 digits';

    if (!formData.expiryDate.trim()) newErrors.expiryDate = 'Expiry date is required';
    else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(formData.expiryDate))
      newErrors.expiryDate = 'Format must be MM/YY';

    if (!formData.cvv.trim()) newErrors.cvv = 'CVV is required';
    else if (!/^\d{3,4}$/.test(formData.cvv)) newErrors.cvv = 'CVV must be 3 or 4 digits';

    if (!formData.nameOnCard.trim()) newErrors.nameOnCard = 'Name on card is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      window.scrollTo(0, 0);
      return;
    }

    setLoading(true);

    try {
      const userId = localStorage.getItem('user_id');

      const payload = {
        user_id: userId,
        customer: {
          fullName: formData.fullName,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
          phone: formData.phone,
          email: formData.email
        },
        payment: {
          cardNumber: formData.cardNumber,
          expiryDate: formData.expiryDate,
          cvv: formData.cvv,
          nameOnCard: formData.nameOnCard
        },
        cart: cartItems,
        summary: orderSummary
      };

      const response = await fetch('http://127.0.0.1:8000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) throw new Error('Failed to place order');

      localStorage.removeItem('cart');

      const result = await response.json();

      // ✅ ADDED: Show alert on successful payment
      window.alert('Your payment was successful! Thank you for your order.');

      navigate('/', {
        state: {
          orderId: result.order_id ?? 'ORD-' + Math.floor(100000 + Math.random() * 900000),
          orderTotal: orderSummary.total,
          items: cartItems
        }
      });

    } catch (error) {
      setErrors({
        payment: 'Payment failed or could not connect to server.'
      });
      console.error('Order failed:', error);
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <h1>Checkout</h1>

        {errors.payment && (
          <div className="error-message global-error">
            {errors.payment}
          </div>
        )}

        <div className="checkout-content">
          <div className="checkout-form-container">
            <form onSubmit={handleSubmit} className="checkout-form">
              <div className="form-section">
                <h2>Delivery Information</h2>

                <div className="form-group">
                  <label htmlFor="fullName">Full Name</label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className={errors.fullName ? 'error' : ''}
                  />
                  {errors.fullName && <span className="error-text">{errors.fullName}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="address">Street Address</label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className={errors.address ? 'error' : ''}
                  />
                  {errors.address && <span className="error-text">{errors.address}</span>}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="city">City</label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className={errors.city ? 'error' : ''}
                    />
                    {errors.city && <span className="error-text">{errors.city}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="state">State</label>
                    <input
                      type="text"
                      id="state"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      className={errors.state ? 'error' : ''}
                    />
                    {errors.state && <span className="error-text">{errors.state}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="zipCode">ZIP Code</label>
                    <input
                      type="text"
                      id="zipCode"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      className={errors.zipCode ? 'error' : ''}
                    />
                    {errors.zipCode && <span className="error-text">{errors.zipCode}</span>}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={errors.phone ? 'error' : ''}
                    />
                    {errors.phone && <span className="error-text">{errors.phone}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={errors.email ? 'error' : ''}
                    />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h2>Payment Information</h2>

                <div className="form-group">
                  <label htmlFor="cardNumber">Card Number</label>
                  <input
                    type="text"
                    id="cardNumber"
                    name="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    className={errors.cardNumber ? 'error' : ''}
                  />
                  {errors.cardNumber && <span className="error-text">{errors.cardNumber}</span>}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="expiryDate">Expiry Date</label>
                    <input
                      type="text"
                      id="expiryDate"
                      name="expiryDate"
                      placeholder="MM/YY"
                      value={formData.expiryDate}
                      onChange={handleInputChange}
                      className={errors.expiryDate ? 'error' : ''}
                    />
                    {errors.expiryDate && <span className="error-text">{errors.expiryDate}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="cvv">CVV</label>
                    <input
                      type="text"
                      id="cvv"
                      name="cvv"
                      placeholder="123"
                      value={formData.cvv}
                      onChange={handleInputChange}
                      className={errors.cvv ? 'error' : ''}
                    />
                    {errors.cvv && <span className="error-text">{errors.cvv}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="nameOnCard">Name on Card</label>
                  <input
                    type="text"
                    id="nameOnCard"
                    name="nameOnCard"
                    value={formData.nameOnCard}
                    onChange={handleInputChange}
                    className={errors.nameOnCard ? 'error' : ''}
                  />
                  {errors.nameOnCard && <span className="error-text">{errors.nameOnCard}</span>}
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary pay-btn"
                disabled={loading}
              >
                {loading ? 'Processing...' : `Pay $${orderSummary.total.toFixed(2)}`}
              </button>
            </form>
          </div>

          <div className="order-summary">
            <h2>Order Summary</h2>

            <div className="summary-items">
              {cartItems.map(item => (
                <div className="summary-item" key={item.product_id}>
                  <div className="item-info">
                    <span>{item.quantity}x</span>
                    <span>{item.name}</span>
                  </div>
                  <div className="item-price">
                    ${(item.quantity * (item.finalPrice ?? item.price)).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className="summary-totals">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${orderSummary.subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Delivery Fee</span>
                <span>${orderSummary.deliveryFee.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Tax</span>
                <span>${orderSummary.tax.toFixed(2)}</span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span>${orderSummary.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
