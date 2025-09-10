import React from "react";
import "..//..//App.css";
import Logo from "..//..//assets/logo.jpg";

const gridItems = [
  {
    title: "SPENTA VISION",
    description:
      "We specialize in Manpower Services, Retail Operations Optimization, and end-to-end Sales Force Management, ensuring businesses scale efficiently with performance-driven teams.",
  },
  {
    title: "SSPL",
    description:
      "Our solutions include Casual Labor deployment, Security personnel placement, Housekeeping (HK), and Field Force Management to streamline your operations effortlessly.",
  },
  {
    title: "INNOVATIONS",
    description:
      "We harness the power of Data Analytics, Mobile App Integration, and Real-Time Tracking to provide transparent, agile, and scalable operational control.",
  },
  {
    title: "SYNERGY",
    description:
      "Our comprehensive HR support includes Recruitment, Payroll Inputs, and Compensation Management systems, enabling seamless HR workflows with accuracy and compliance.",
  },
];

const SpentaGroupGrid = () => {
  return (
    <div className="spenta-grid-container">
      {gridItems.map((item, idx) => (
        <div key={idx} className={`grid-box box-${idx + 1}`}>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </div>
      ))}

      <div className="grid-center-logo">
        <img src={Logo} alt="Spenta Vision Logo" />
      </div>
    </div>
  );
};

export default SpentaGroupGrid;
