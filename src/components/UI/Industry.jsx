import React from "react";
import "../../App.css";

const industries = [
  { icon: "🛒", title: "FMCG", description: "Fast-moving consumer goods" },
  { icon: "💖", title: "Wellness & Health", description: "Healthcare and wellness products" },
  { icon: "🏬", title: "Retail", description: "Retail chains and outlets" },
  { icon: "📱", title: "Telecom", description: "Telecommunications services" },
  { icon: "🚚", title: "Logistics", description: "Supply chain and logistics" },
  { icon: "✨", title: "Personal Care", description: "Beauty and personal care" },
];

export const Industry = () => {
  return (
    <section className="industries-section">
      <div className="industries-header">
        <h2 className="industries-title">Industries We Serve</h2>
        <p className="industries-description">
          Our expertise spans across diverse industries, delivering tailored BTL marketing solutions for each sector.
        </p>
      </div>
      <div className="industries-list">
        {industries.map((industry, idx) => (
          <div className="industry-card" key={idx}>
            <div className="industry-icon">{industry.icon}</div>
            <h3 className="industry-card-title">{industry.title}</h3>
            <p className="industry-card-description">{industry.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

