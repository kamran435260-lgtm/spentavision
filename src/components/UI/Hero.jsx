import './Hero.css';
import heroImage from '../../assets/photohero.jpg'; // Replace with your image
export const Hero =() =>{
    return(
        <section className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1>Empowering Workforce. Enabling Success.</h1>
          <p>Trusted manpower and field service solutions across industries.</p>
          <div className="hero-buttons">
            <a href="/contact" className="btn btn-primary">Get in Touch</a>
            <a href="/services" className="btn btn-outline">Explore Services</a>
          </div>
        </div>
        <div className="hero-image">
          <img src={heroImage} alt="Field service team" />
        </div>
      </div>
    </section>
    )
}