import React from "react";
import ".//..//App.css";

export const About = () => {
  return (
    <section className="about-container">
      <div className="about-header">
        <h1>About Us</h1>
        <p>
          A fledgling Manpower Management company, we aid global brands to be worry-free when it comes to Recruitment, Payroll, Retail IQ, Workforce Management, Visual Merchandising, IT Intelligence, BTL Marketing, Activations, Loyalty Programs, and Promotional Sales.
        </p>
      </div>

      <div className="about-subsection">
        <h2>What We Do</h2>
        <p>
          We help you sell your product or services with ease and effectiveness. We connect with your demand and always ensure our supply.
        </p>
      </div>

      <div className="about-grid">
        <div className="about-card">
          <h3>GeoTagging</h3>
          <p>
            Mobile-based geo-tagged and geo-fenced ID login for attendance and leaves. Track attendance and targets effectively.
          </p>
        </div>
        <div className="about-card">
          <h3>MIS Dashboard</h3>
          <p>
            Access daily/monthly attendance, sales targets, and achievements through a centralized MIS dashboard.
          </p>
        </div>
        <div className="about-card">
          <h3>Sales Tracking</h3>
          <p>
            Record daily sales and capture real-time market intelligence for smarter decisions.
          </p>
        </div>
      </div>

      <div className="about-stats">
        <div className="stat-card">
          <h3>20+ Years of Partnerships</h3>
          <p>
            Trusted by elite brands across FMCG, FMCD, TELECOM, LOGISTICS, and RETAIL sectors.
          </p>
        </div>
        <div className="stat-card">
          <h3>Pan India Presence</h3>
          <p>
            Operations across 20+ states with local expertise to serve your brand wherever you grow.
          </p>
        </div>
        <div className="stat-card">
          <h3>Expert Staffing</h3>
          <p>
            Specialists in recruiting and deploying talent for sales, marketing, delivery, promotions, and more.
          </p>
        </div>
      </div>

      <div className="about-contact">
        <h2>Contact Information</h2>
        <p>
          <strong>Head Office (Mumbai):</strong><br />
          33B, Apurva Estate, Makwana Road, Marol, Andheri (E), Mumbai - 400059
        </p>
        <p>
          <strong>Phone:</strong> +91 7322017431 / +91 9930398630
        </p>
        <p>
          <strong>Email:</strong> Fahim.khan@spentavision.com
        </p>
      </div>
    </section>
  );
};

