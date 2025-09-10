import React from "react";
import "..//App.css";

const service = [
  {
    title: "BTL Marketing & Activations",
    description:
      "Comprehensive below-the-line marketing campaigns designed to create direct engagement with your target audience.",
  },
  {
    title: "RWA/Society Engagement",
    description:
      "Specialized programs for residential welfare associations and society-level promotional activities.",
  },
  {
    title: "Promoter & Field Staffing",
    description:
      "Trained promotional staff and field teams to represent your brand professionally across India.",
  },
  {
    title: "Sampling Campaigns",
    description:
      "Strategic product sampling campaigns to drive trial and awareness in target markets.",
  },
  {
    title: "HRMS App & Sales Reporting",
    description:
      "Real-time tracking, geo-tagged reporting, and comprehensive analytics for campaign performance.",
  },
  {
    title: "Logistics & Event Setup",
    description:
      "End-to-end logistics management and event setup services for seamless campaign execution.",
  },
];

export const Services = () => {
  return (
    <section className="services-section">
      <div className="services-header">
        <h2>Our Services</h2>
        <p>
          Comprehensive BTL marketing solutions designed to maximize your brand's impact and reach across India.
        </p>
      </div>
      <div className="services-grid">
        {service.map((service, index) => (
          <div className="service-card" key={index}>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

