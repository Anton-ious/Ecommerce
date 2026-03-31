import React, { useState } from "react";
import { Helmet } from "react-helmet";
import "../pages/Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitMessage, setSubmitMessage] = useState("");
  const [expandedFaq, setExpandedFaq] = useState(null);

  const faqItems = [
    {
      id: 1,
      question: "What is your return policy?",
      answer:
        "We offer a 30-day money-back guarantee on all products. If you're not satisfied for any reason, simply initiate a return through your account dashboard and we'll process it within 5-7 business days.",
    },
    {
      id: 2,
      question: "How long does shipping take?",
      answer:
        "Standard shipping typically takes 5-10 business days. Express shipping (2-3 business days) is available from $12.99. Free shipping applies to orders over $50.",
    },
    {
      id: 3,
      question: "Is my payment information secure?",
      answer:
        "Yes, we use 256-bit SSL encryption for all transactions. Your payment information is never stored on our servers and is processed through PCI-compliant payment gateways.",
    },
    {
      id: 4,
      question: "Do you ship internationally?",
      answer:
        "Currently, we ship to most countries in North America and Europe. International shipping rates vary by location. Check your country at checkout to confirm availability.",
    },
    {
      id: 5,
      question: "How do I track my order?",
      answer:
        "Once your order ships, you'll receive a tracking number via email. You can use this number to track your package in real-time on our website or the carrier's site.",
    },
    {
      id: 6,
      question: "Can I modify or cancel my order?",
      answer:
        "Orders can be modified or cancelled within 24 hours of placement. After 24 hours, the order enters fulfillment and cannot be changed. Contact us immediately for assistance.",
    },
    {
      id: 7,
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit cards (Visa, Mastercard, American Express), PayPal, Apple Pay, and Google Pay for your convenience.",
    },
    {
      id: 8,
      question: "How can I contact customer support?",
      answer:
        "You can reach our support team via email at support@qualitystyle.com, through the contact form below, or call 1-800-QUALITY during business hours (Mon-Fri, 9 AM - 5 PM EST).",
    },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.subject ||
      !formData.message
    ) {
      setSubmitMessage("Please fill in all fields");
      setTimeout(() => setSubmitMessage(""), 3000);
      return;
    }

    // Store in localStorage
    const contacts = JSON.parse(
      localStorage.getItem("contact_submissions") || "[]",
    );
    contacts.push({
      ...formData,
      timestamp: new Date().toISOString(),
    });
    localStorage.setItem("contact_submissions", JSON.stringify(contacts));

    setSubmitMessage("✓ Thank you! We'll get back to you within 24 hours.");
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
    setTimeout(() => setSubmitMessage(""), 4000);
  };

  const toggleFaq = (id) => {
    setExpandedFaq(expandedFaq === id ? null : id);
  };

  return (
    <>
      <Helmet>
        <title>Contact Us</title>
        <meta name="description" content="Get in touch with us" />
      </Helmet>

      {/* Hero Section */}
      <div className="contact-hero">
        <h1>Get In Touch</h1>
        <p>
          We'd love to hear from you. Send us a message and we'll respond as
          soon as possible.
        </p>
      </div>

      <div className="contact-container">
        {/* Contact Info Cards */}
        <section className="contact-info-section">
          <div className="info-grid">
            <div className="info-card">
              <div className="info-icon">📍</div>
              <h3>Address</h3>
              <p>123 Fashion Street</p>
              <p>New York, NY 10001</p>
              <p>United States</p>
            </div>
            <div className="info-card">
              <div className="info-icon">📞</div>
              <h3>Phone</h3>
              <p>+1 (800) 123-4567</p>
              <p>Available Monday-Friday</p>
              <p>9 AM - 5 PM EST</p>
            </div>
            <div className="info-card">
              <div className="info-icon">✉️</div>
              <h3>Email</h3>
              <p>support@qualitystyle.com</p>
              <p>Response time: 24 hours</p>
              <p>Chat with us anytime</p>
            </div>
            <div className="info-card">
              <div className="info-icon">🕐</div>
              <h3>Business Hours</h3>
              <p>Mon - Fri: 9 AM - 5 PM</p>
              <p>Saturday: 10 AM - 3 PM</p>
              <p>Sunday: Closed</p>
            </div>
          </div>
        </section>

        {/* Contact Form & Map */}
        <section className="contact-form-section">
          <div className="form-wrapper">
            <h2>Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="How can we help?"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us more about your inquiry..."
                  rows="6"
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary">
                Send Message
              </button>

              {submitMessage && (
                <p
                  className={`submit-message ${submitMessage.includes("Thank") ? "success" : "error"}`}
                >
                  {submitMessage}
                </p>
              )}
            </form>
          </div>

          {/* Map Section */}
          <div className="map-wrapper">
            <h2>Find Us</h2>
            <iframe
              title="Quality Style Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.108847098699!2d-74.00560342346852!3d40.74844097113451!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xb1e44add5a0d4ef6!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1698000000000"
              width="100%"
              height="400"
              style={{ border: 0, borderRadius: "12px" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="faq-section">
          <div className="section-header">
            <h2>Frequently Asked Questions</h2>
            <p>
              Find answers to common questions about our products, shipping, and
              policies
            </p>
          </div>

          <div className="faq-list">
            {faqItems.map((item) => (
              <div key={item.id} className="faq-item">
                <button
                  className={`faq-question ${expandedFaq === item.id ? "active" : ""}`}
                  onClick={() => toggleFaq(item.id)}
                  aria-expanded={expandedFaq === item.id}
                >
                  <span>{item.question}</span>
                  <span className="faq-icon">▼</span>
                </button>
                {expandedFaq === item.id && (
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
