import "./Why.css";
import pan from "../../assets/Pan.png";
import top from "../../assets/Top.png";
import years from '../../assets/Years.png'
import deploy from "../../assets/Exp.png";

const features = [
  {
    title: "Pan-India Presence across 20+ States",
    description: "We operate across 20+ states, delivering excellence everywhere.",
    image: pan,
  },
  {
    title: "Trusted by Top Brands",
    description: "Multiple industries trust us for our reliability and expertise.",
    image: top,
  },
  {
    title: "Specialized Talent Deployment",
    description: "Expertise in Sales, Marketing, Promotions, Delivery, and Retail.",
    image: deploy,
  },
  {
    title: "20+ Years of Excellence",
    description:
      "Our journey of 20+ years reflects a legacy built on trust, expertise, and a relentless pursuit of excellence.",
    image: years,
  },
];

export const Why = () => {
  return (
    <section className="why-section">
      <h2 className="why-title">Why Choose Spenta</h2>

      <div className="why-carousel">
        <div className="why-track">
          {[...features, ...features].map((item, index) => (
            <div className="why-card" key={index}>
              <img src={item.image} alt={item.title} className="why-image" />
              <div className="why-content">
                <h3 className="why-heading">{item.title}</h3>
                <p className="why-description">{item.description}</p>
                <a href="/about" className="why-link">
                  Read More →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

