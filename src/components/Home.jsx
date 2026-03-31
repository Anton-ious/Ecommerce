import React, { useContext, useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router";
import { ProductContext } from "../context/ProductContext";
import ProductCard from "./ProductCard";
import "../pages/Home.css";

export default function Home() {
  const { products } = useContext(ProductContext);
  const [email, setEmail] = useState("");
  const [subscriptionMessage, setSubscriptionMessage] = useState("");

  // Get featured products (rating >= 4.0)
  const featuredProducts = products
    .filter((p) => p.rating && p.rating.rate >= 4.0)
    .slice(0, 6);

  // Get new arrivals (first 6 products)
  const newArrivals = products.slice(0, 6);

  const handleNewsletterSubscribe = (e) => {
    e.preventDefault();
    if (!email) {
      setSubscriptionMessage("Please enter an email");
      setTimeout(() => setSubscriptionMessage(""), 3000);
      return;
    }

    // Store email in localStorage
    const emails = JSON.parse(
      localStorage.getItem("newsletter_emails") || "[]",
    );
    if (!emails.includes(email)) {
      emails.push(email);
      localStorage.setItem("newsletter_emails", JSON.stringify(emails));
    }

    setSubscriptionMessage("✓ Thanks for subscribing!");
    setEmail("");
    setTimeout(() => setSubscriptionMessage(""), 4000);
  };

  return (
    <>
      <Helmet>
        <title>Home Page</title>
        <meta name="description" content="Welcome to our Home Page" />
      </Helmet>

      {/* Hero Section */}
      <div className="intro">
        <h1 className="hero-title text-light">Quality Meets Style</h1>
        <p className="lead">
          Discover our curated collection of premium electronics, jewelry, and
          fashion. Shop Now
        </p>
        <Link to="/products" className="btn btn-outline-primary px-4 mt-4">
          See all products
        </Link>
      </div>

      {/* Trust Badges Section */}
      <section className="trust-badges-section">
        <div className="section-header">
          <h2>Why Shop With Us</h2>
        </div>
        <div className="container">
          <div className="badges-grid">
            <div className="badge-card">
              <div className="badge-icon">🔒</div>
              <h4>SSL Secure</h4>
              <p>Your data is encrypted and protected</p>
            </div>
            <div className="badge-card">
              <div className="badge-icon">✓</div>
              <h4>100% Authentic</h4>
              <p>All products guaranteed genuine</p>
            </div>
            <div className="badge-card">
              <div className="badge-icon">↩️</div>
              <h4>Money-Back Guarantee</h4>
              <p>30-day returns, no questions asked</p>
            </div>
            <div className="badge-card">
              <div className="badge-icon">🚚</div>
              <h4>Free Shipping</h4>
              <p>On orders above $50</p>
            </div>
            <div className="badge-card">
              <div className="badge-icon">📞</div>
              <h4>24/7 Support</h4>
              <p>We're here to help anytime</p>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="new-arrivals-section">
        <div className="section-header">
          <h2>New Arrivals</h2>
          <p className="section-subtitle">Latest additions to our collection</p>
        </div>
        <div className="container">
          <div className="products-grid">
            {newArrivals.length > 0 ? (
              newArrivals.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  image={product.image}
                  title={product.title}
                  price={product.price}
                  description={product.description}
                />
              ))
            ) : (
              <p className="text-center text-muted">Loading new arrivals...</p>
            )}
          </div>
        </div>
        <div className="text-center mt-4">
          <Link to="/products" className="btn btn-primary">
            Shop All New Arrivals →
          </Link>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="newsletter-content">
          <h2>Stay Updated</h2>
          <p>
            Subscribe to our newsletter for exclusive deals, new arrivals, and
            style tips
          </p>
          <form
            onSubmit={handleNewsletterSubscribe}
            className="newsletter-form"
          >
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="newsletter-input"
            />
            <button type="submit" className="btn btn-primary ms-2">
              Subscribe
            </button>
          </form>
          {subscriptionMessage && (
            <p className="subscription-message">{subscriptionMessage}</p>
          )}
        </div>
      </section>

      {/* Social Links Section */}
      <section className="social-section">
        <div className="section-header">
          <h3>Connect With Us</h3>
        </div>
        <div className="social-icons">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            aria-label="Instagram"
          >
            📷
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            aria-label="Twitter"
          >
            𝕏
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            aria-label="Facebook"
          >
            f
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            aria-label="LinkedIn"
          >
            in
          </a>
        </div>
      </section>
    </>
  );
}
