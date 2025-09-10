import React from 'react';
import '../App.css';

export const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! Your message has been submitted.');
    // You can integrate form submission logic here.
  };

  return (
    <section className="contact-section">
      <div className="contact-header">
        <h2>Let's Plan Your Next Campaign</h2>
        <p>
          Ready to take your BTL marketing to the next level? Get in touch with our team for a customized proposal.
        </p>
      </div>
      <div className="contact-main">
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input type="text" name="name" required />
          </label>
          <label>
            Email
            <input type="email" name="email" required />
          </label>
          <label>
            Phone
            <input type="tel" name="phone" />
          </label>
          <label>
            Message
            <textarea
              name="message"
              required
              placeholder="Tell us about your campaign requirements..."
            />
          </label>
          <button type="submit">Send Message</button>
        </form>

        <div className="contact-info-outer">
          <div className="contact-info-card">
            <h3>Get in Touch</h3>
            <div className="info-line">
              <span className="info-icon">📍</span>
              <div>
                <span className="info-label">Address</span>
                <div>
                  338, Apurva Estate, Marol,<br />
                  Andheri (E), Mumbai, India
                </div>
              </div>
            </div>
            <div className="info-line">
              <span className="info-icon">✉️</span>
              <div>
                <span className="info-label">Email</span>
                <div>info@spentavision.com</div>
              </div>
            </div>
            <div className="info-line">
              <span className="info-icon">📞</span>
              <div>
                <span className="info-label">Phone</span>
                <div>+91-9930398630</div>
              </div>
            </div>
            <div className="business-hours-card">
              <div className="info-label" style={{ marginBottom: '8px' }}>
                Business Hours
              </div>
              <div className="hours-row">
                <span>Monday - Friday:</span>
                <span>9:00 AM - 6:00 PM</span>
              </div>
              <div className="hours-row">
                <span>Saturday:</span>
                <span>9:00 AM - 2:00 PM</span>
              </div>
              <div className="hours-row">
                <span>Sunday:</span>
                <span>Closed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
