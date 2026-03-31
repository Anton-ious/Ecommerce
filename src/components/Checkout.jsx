import React, { useContext, useState } from "react";
import { Helmet } from "react-helmet";
import { Link, useNavigate } from "react-router";
import { ProductContext } from "../context/ProductContext";
import "../pages/Checkout.css";

export default function Checkout() {
  const { products, prod_cart, setProductCart } = useContext(ProductContext);
  const navigate = useNavigate();

  // Form state
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const [errors, setErrors] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Get cart items with details and quantities
  const cartItems = prod_cart
    .map((cartItem) => {
      const product = products.find((p) => p.id === cartItem.id);
      return product ? { ...product, qty: cartItem.qty } : null;
    })
    .filter(Boolean);

  // Calculate totals (multiply price by quantity)
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0,
  );
  const tax = subtotal * 0.1; // 10% tax
  const shipping = subtotal > 100 ? 0 : 10;
  const total = subtotal + tax + shipping;

  // Form validation
  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = "First name required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name required";
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
      newErrors.email = "Valid email required";
    if (!formData.phone.match(/^\d{10,}$/))
      newErrors.phone = "Valid phone required";
    if (!formData.address.trim()) newErrors.address = "Address required";
    if (!formData.city.trim()) newErrors.city = "City required";
    if (!formData.state.trim()) newErrors.state = "State required";
    if (!formData.zipCode.match(/^\d{5,}$/))
      newErrors.zipCode = "Valid zip required";
    if (!formData.cardName.trim())
      newErrors.cardName = "Card holder name required";
    if (!formData.cardNumber.match(/^\d{16}$/))
      newErrors.cardNumber = "Valid 16-digit card number required";
    if (!formData.expiry.match(/^\d{2}\/\d{2}$/))
      newErrors.expiry = "Format: MM/YY";
    if (!formData.cvv.match(/^\d{3,4}$/)) newErrors.cvv = "Valid CVV required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      // Save order to localStorage
      const orders = JSON.parse(localStorage.getItem("orders") || "[]");
      const newOrder = {
        id: Date.now(),
        date: new Date().toLocaleDateString(),
        items: cartItems,
        subtotal,
        tax,
        shipping,
        total,
        billingInfo: formData,
      };
      orders.push(newOrder);
      localStorage.setItem("orders", JSON.stringify(orders));

      // Clear cart after order is placed
      setProductCart([]);

      setIsProcessing(false);
      setOrderPlaced(true);
    }, 2000);
  };

  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <>
        <Helmet>
          <title>Checkout</title>
          <meta name="description" content="Checkout" />
        </Helmet>
        <div className="empty-checkout">
          <div className="empty-state">
            <h2>Your cart is empty</h2>
            <p>Add items to your cart before checking out</p>
            <Link to="/Products" className="btn btn-primary">
              Continue Shopping
            </Link>
          </div>
        </div>
      </>
    );
  }

  if (orderPlaced) {
    return (
      <>
        <Helmet>
          <title>Order Confirmation</title>
        </Helmet>
        <div className="order-confirmation">
          <div className="confirmation-card">
            <div className="success-icon">✓</div>
            <h2>Order Placed Successfully!</h2>
            <p>Thank you for your purchase.</p>
            <div className="order-details">
              <p>
                <strong>Order ID:</strong> #{Date.now()}
              </p>
              <p>
                <strong>Total Amount:</strong> ${total.toFixed(2)}
              </p>
              <p>Confirmation email sent to {formData.email}</p>
            </div>
            <Link to="/" className="btn btn-primary">
              Back to Home
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Checkout</title>
        <meta name="description" content="Complete your purchase" />
      </Helmet>

      <div className="checkout-container">
        {/* Checkout Header */}
        <div className="checkout-header">
          <h1>Checkout</h1>
          <p className="step-indicator">
            Step 1: Billing Info | Step 2: Review | Step 3: Payment
          </p>
        </div>

        <div className="checkout-content">
          {/* Form Section */}
          <div className="checkout-form-section">
            <form onSubmit={handleSubmit} className="checkout-form">
              {/* Billing Information */}
              <div className="form-section">
                <h3>Billing Information</h3>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="firstName">First Name *</label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className={errors.firstName ? "error" : ""}
                      placeholder="John"
                    />
                    {errors.firstName && (
                      <span className="error-message">{errors.firstName}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="lastName">Last Name *</label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className={errors.lastName ? "error" : ""}
                      placeholder="Doe"
                    />
                    {errors.lastName && (
                      <span className="error-message">{errors.lastName}</span>
                    )}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={errors.email ? "error" : ""}
                      placeholder="john@example.com"
                    />
                    {errors.email && (
                      <span className="error-message">{errors.email}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={errors.phone ? "error" : ""}
                      placeholder="1234567890"
                    />
                    {errors.phone && (
                      <span className="error-message">{errors.phone}</span>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="address">Address *</label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className={errors.address ? "error" : ""}
                    placeholder="123 Main Street"
                  />
                  {errors.address && (
                    <span className="error-message">{errors.address}</span>
                  )}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="city">City *</label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className={errors.city ? "error" : ""}
                      placeholder="New York"
                    />
                    {errors.city && (
                      <span className="error-message">{errors.city}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="state">State *</label>
                    <input
                      type="text"
                      id="state"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      className={errors.state ? "error" : ""}
                      placeholder="NY"
                    />
                    {errors.state && (
                      <span className="error-message">{errors.state}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="zipCode">ZIP Code *</label>
                    <input
                      type="text"
                      id="zipCode"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      className={errors.zipCode ? "error" : ""}
                      placeholder="10001"
                    />
                    {errors.zipCode && (
                      <span className="error-message">{errors.zipCode}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Payment Information */}
              <div className="form-section">
                <h3>Payment Information</h3>

                <div className="form-group">
                  <label htmlFor="cardName">Cardholder Name *</label>
                  <input
                    type="text"
                    id="cardName"
                    name="cardName"
                    value={formData.cardName}
                    onChange={handleInputChange}
                    className={errors.cardName ? "error" : ""}
                    placeholder="John Doe"
                  />
                  {errors.cardName && (
                    <span className="error-message">{errors.cardName}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="cardNumber">Card Number *</label>
                  <input
                    type="text"
                    id="cardNumber"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    className={errors.cardNumber ? "error" : ""}
                    placeholder="1234567890123456"
                    maxLength="16"
                  />
                  {errors.cardNumber && (
                    <span className="error-message">{errors.cardNumber}</span>
                  )}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="expiry">Expiry Date (MM/YY) *</label>
                    <input
                      type="text"
                      id="expiry"
                      name="expiry"
                      value={formData.expiry}
                      onChange={handleInputChange}
                      className={errors.expiry ? "error" : ""}
                      placeholder="12/25"
                      maxLength="5"
                    />
                    {errors.expiry && (
                      <span className="error-message">{errors.expiry}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="cvv">CVV *</label>
                    <input
                      type="text"
                      id="cvv"
                      name="cvv"
                      value={formData.cvv}
                      onChange={handleInputChange}
                      className={errors.cvv ? "error" : ""}
                      placeholder="123"
                      maxLength="4"
                    />
                    {errors.cvv && (
                      <span className="error-message">{errors.cvv}</span>
                    )}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary checkout-btn"
                disabled={isProcessing}
              >
                {isProcessing ? "Processing..." : `Pay $${total.toFixed(2)}`}
              </button>
              <Link to="/CartProducts" className="btn btn-outline-primary">
                Back to Cart
              </Link>
            </form>
          </div>

          {/* Order Summary Section */}
          <div className="order-summary-section">
            <div className="order-summary">
              <h3>Order Summary</h3>

              <div className="summary-items">
                {cartItems.map((item) => (
                  <div key={item.id} className="summary-item">
                    <div className="item-info">
                      <img src={item.image} alt={item.title} />
                      <div>
                        <p className="item-title">{item.title}</p>
                        <p className="item-category">
                          {item.category?.name || "Uncategorized"}
                        </p>
                        <p className="item-quantity text-muted">
                          Qty: {item.qty}
                        </p>
                      </div>
                    </div>
                    <p className="item-price">
                      ${(item.price * item.qty).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="summary-divider"></div>

              <div className="summary-totals">
                <div className="total-row">
                  <span>Subtotal:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="total-row">
                  <span>Tax (10%):</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="total-row">
                  <span>
                    Shipping:
                    {shipping === 0 && (
                      <span className="free-shipping"> FREE</span>
                    )}
                  </span>
                  <span>${shipping.toFixed(2)}</span>
                </div>
              </div>

              <div className="summary-divider"></div>

              <div className="grand-total">
                <span>Grand Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>

              {subtotal <= 100 && (
                <div className="free-shipping-offer">
                  <p>
                    Add ${(100 - subtotal).toFixed(2)} more for FREE shipping!
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
