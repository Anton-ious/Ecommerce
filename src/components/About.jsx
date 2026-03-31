import React from "react";
import { Helmet } from "react-helmet";
import heroImg from "../assets/image.avif";
import { Link } from "react-router";
import "../pages/About.css";

export default function About() {
  const team = [
    {
      name: "Antonious Sameh",
      role: "Founder & CEO",
      bio: "Passionate about curated style and sustainable sourcing.",
      icon: "👔",
    },
    {
      name: "Liam Carter",
      role: "Head of Design",
      bio: "Leads product direction and visual identity.",
      icon: "🎨",
    },
    {
      name: "Maya Singh",
      role: "Customer Experience",
      bio: "Ensures our customers feel cared for at every step.",
      icon: "💬",
    },
  ];

  const stats = [
    {
      icon: "🛍️",
      number: "1.2k+",
      label: "Products",
      description: "Carefully curated items",
    },
    {
      icon: "😊",
      number: "8k+",
      label: "Happy Customers",
      description: "Trusted by thousands",
    },
    {
      icon: "🌍",
      number: "50+",
      label: "Countries",
      description: "Worldwide delivery",
    },
    {
      icon: "⭐",
      number: "4.9/5",
      label: "Avg Rating",
      description: "Customer satisfaction",
    },
  ];

  return (
    <>
      <Helmet>
        <title>About Us</title>
        <meta name="description" content="Learn more about our company" />
      </Helmet>

      <div className="about-page">
        {/* Hero Section */}
        <section className="about-hero">
          <div className="container">
            <div className="row g-4 align-items-center">
              <div className="col-lg-6">
                <h1 className="hero-title">Quality Meets Style</h1>
                <p className="lead">
                  We source and curate quality apparel and accessories to bring
                  a timeless, approachable collection to your wardrobe.
                </p>
                <p className="hero-description">
                  From small-batch makers to thoughtful designers, our selection
                  focuses on craftsmanship, value, and sustainability. Every
                  piece is selected with care to ensure the highest quality.
                </p>
                <Link to="/contact" className="btn btn-primary mt-4">
                  Get in touch
                </Link>
              </div>
              <div className="col-lg-6 text-center">
                <img
                  src={heroImg}
                  alt="Our store"
                  className="img-fluid rounded about-hero-img"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="stats-section">
          <div className="container">
            <div className="stats-grid">
              {stats.map((stat, idx) => (
                <div key={idx} className="stat-card">
                  <div className="stat-icon">{stat.icon}</div>
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                  <div className="stat-description">{stat.description}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="mission-section">
          <div className="container">
            <div className="row g-4 align-items-center">
              <div className="col-lg-6 order-lg-2">
                <h2 className="section-title">Our Mission</h2>
                <p className="mission-description">
                  We believe great style shouldn't cost the planet. Our mission
                  is to make well-made, responsible products accessible to
                  everyone while supporting independent makers and designers.
                </p>
                <ul className="mission-values">
                  <li>
                    <span className="value-icon">✓</span>
                    <div>
                      <h4>Sustainable</h4>
                      <p>Eco-friendly sourcing and packaging</p>
                    </div>
                  </li>
                  <li>
                    <span className="value-icon">✓</span>
                    <div>
                      <h4>Authentic</h4>
                      <p>100% genuine products guaranteed</p>
                    </div>
                  </li>
                  <li>
                    <span className="value-icon">✓</span>
                    <div>
                      <h4>Accessible</h4>
                      <p>Quality fashion for everyone</p>
                    </div>
                  </li>
                  <li>
                    <span className="value-icon">✓</span>
                    <div>
                      <h4>Supportive</h4>
                      <p>Empowering independent designers</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="col-lg-6 order-lg-1">
                <div className="mission-visual">
                  <img
                    src={heroImg}
                    alt="Our values"
                    className="img-fluid rounded"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="team-section">
          <div className="container">
            <div className="section-header">
              <h2>Meet the Team</h2>
              <p>Dedicated professionals passionate about quality and style</p>
            </div>

            <div className="team-grid">
              {team.map((t) => (
                <div key={t.name} className="team-card">
                  <div className="team-card-inner">
                    <img src={heroImg} alt={t.name} className="team-avatar" />
                    <div className="team-role-icon">{t.icon}</div>
                  </div>
                  <div className="team-info">
                    <h3 className="team-name">{t.name}</h3>
                    <div className="team-role">{t.role}</div>
                    <p className="team-bio">{t.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <div className="container">
            <div className="cta-content">
              <h2>Ready to Experience Quality Style?</h2>
              <p>
                Join thousands of satisfied customers and discover your new
                favorite pieces
              </p>
              <div className="cta-buttons">
                <Link to="/products" className="btn btn-primary">
                  Shop Now
                </Link>
                <Link to="/contact" className="btn btn-outline-primary">
                  Get in Touch
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
