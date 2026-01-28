import { useState } from "react";
import { FaInstagram, FaFacebookF, FaTwitter ,FaEnvelope } from "react-icons/fa";
import "../styles/comingSoon.css";
import logo from "../assets/logo.png";

const ComingSoon = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;

    // Simple local success
    setSubmitted(true);
    setEmail("");
  };

  return (
    <main className="landing">
      <section className="card">
        {/* Logo */}
        <img src={logo} alt="Royal Chai Brand Logo" className="logo" />

        {/* Tagline */}
        <h1 className="tagline">Brew the Royal Tradition</h1>

        {/* Description */}
        <p className="description">
          A premium instant chai tea premix inspired by royal Indian households.
          Crafted to deliver warmth, elegance, and authentic flavor in every cup.
        </p>

        {/* Status */}
        <span className="status">Launching Soon</span>

        {/* Email Form */}
        {!submitted ? (
          <form className="email-form" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">Get Early Access</button>
          </form>
        ) : (
          <p className="success-message">
            Thank you for joining us. We’ll notify you at launch.
          </p>
        )}

        {/* Social Icons */}
        <nav className="social-links">
          <a href="https://portfolioo-alpha-nine.vercel.app/" aria-label="Instagram">
            <FaInstagram />
          </a>
          <a href="#" aria-label="Facebook">
            <FaFacebookF />
          </a>
          <a href="#" aria-label="Twitter">
            <FaTwitter />
           <a
            href="mailto:nk2616563@gmail.com?subject=Early%20Access%20Signup&body=Hello%2C%20I%20want%20to%20join%20early%20access."
            aria-label="Email"
            target="_blank"
            rel="noopener noreferrer"
            >
            <FaEnvelope />
            </a>
          </a>
        </nav>
      </section>
    </main>
  );
};

export default ComingSoon;
