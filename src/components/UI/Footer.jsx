import './Footer.css';

 export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Left: Branding */}
        <div className="footer-brand">
          <h2>Spenta Vision</h2>
          <p>Trusted Partner in Manpower & Field Solutions.</p>
        </div>

        {/* Center: Quick Links */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* Right: Contact */}
        <div className="footer-contact">
          <h4>Contact Info</h4>
          <p>Email: info@spenta-vision.com</p>
          <p>Phone: +91 xxxxx 43210</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Spenta Vision Techno Service Pvt. Ltd. All rights reserved.</p>
      </div>
    </footer>
  );
};

