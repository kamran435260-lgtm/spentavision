import React, { useState } from "react";
import "../pages/Contact.css";

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="contact-section">
      <div className="contact-wrapper">
        <h2 className="contact-title">Get in Touch</h2>
        <p className="contact-subtext">
          Have a question or need support? Reach out — we’re here to help.
        </p>

        <div className="contact-content">
          {/* Contact Form */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows="6"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
            <button type="submit" className="contact-button">Send Message</button>
          </form>

          {/* Contact Info */}
          <div className="contact-details">
            <h3>Contact Information</h3>
            <div className="detail-item">
              <strong>Office Address:</strong>
              <p>Spenta Vision Pvt. Ltd.</p>
              <p>123 Business Avenue, Sector 45</p>
              <p>Mumbai, Maharashtra, India</p>
            </div>

            <div className="detail-item">
              <strong>Phone (Sales):</strong>
              <p><a href="tel:+919876543210">+91 98765 43210</a></p>
            </div>

            <div className="detail-item">
              <strong>Phone (Support):</strong>
              <p><a href="tel:+919123456789">+91 91234 56789</a></p>
            </div>

            <div className="detail-item">
              <strong>Email:</strong>
              <p><a href="mailto:contact@spenta-vision.com">contact@spenta-vision.com</a></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
