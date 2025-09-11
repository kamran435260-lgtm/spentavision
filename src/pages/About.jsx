import "../pages/About.css";

import { Why } from "../components/UI/Why";



export const About = () => {
  return (
    <section className="about-section">
      {/* Intro */}
      <div className="about-intro">
        <h2 className="about-title">About Spenta Vision</h2>
        <p className="about-text">
          As an experienced manpower management company, we empower leading
          global brands with seamless workforce solutions.
        </p>
        <p className="about-text">
          From Recruitment and Payroll to Retail Intelligence, Workforce
          Management, Visual Merchandising, IT Intelligence, BTL Marketing,
          Activations, Loyalty Programs, and Promotional Sales — we take care of
          it all. With our trained professionals we ensure consistent service
          delivery and enhanced performance at every level.
        </p>
        <p className="about-text highlight">
          Our commitment is simple — reliable people, dependable processes, and
          results that elevate your business. To help you focus on growing your
          business while we handle your workforce needs seamlessly.
        </p>
      </div>
    <Why/>
      
    </section>
  );
};
