/*code updated */
import React, { useState } from 'react';
// import './contact.css'; // Make sure this CSS file is linked in your project

const ContactPage = () => {
  // Form data state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  // Success and loading states
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Handle changes in input fields
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Simulate form submission (Replace this with API call)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://127.0.0.1:8000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
      } else {
        const data = await response.json();
        setError(data.message || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error(error);
      setError('Failed to send message. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="custom-contact-page">
      <div className="custom-contact-header">
        <h1>Contact Us</h1>
        <p>We'd love to hear from you. Please fill in the form below.</p>
      </div>

      <div className="custom-contact-body">
        <div className="custom-contact-info">
          {/* Static contact information - can be moved to backend later */}
          <div className="custom-info-item">
            <i className="fas fa-map-marker-alt"></i>
            <p>123 Food Street, Cuisine City</p>
          </div>
          <div className="custom-info-item">
            <i className="fas fa-phone"></i>
            <p>+1 (555) 123-4567</p>
          </div>
          <div className="custom-info-item">
            <i className="fas fa-envelope"></i>
            <p>support@fooddelivery.com</p>
          </div>
        </div>

        <div className="custom-contact-form-container">
          {submitted ? (
            // Success message UI
            <div className="custom-success-message">
              <i className="fas fa-check-circle"></i>
              <h3>Message Sent!</h3>
              <p>We'll get back to you shortly.</p>
              <button onClick={() => setSubmitted(false)} className="custom-btn">Send Another</button>
            </div>
          ) : (
            // Contact form
            <form className="custom-contact-form" onSubmit={handleSubmit}>
              {/* Error message if any field is missing */}
              {error && <div className="custom-error">{error}</div>}

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
              />
              <textarea
                name="message"
                rows="5"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
              ></textarea>

              <button type="submit" className="custom-btn" disabled={loading}>
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactPage;

