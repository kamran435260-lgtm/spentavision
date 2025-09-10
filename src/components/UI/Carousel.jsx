import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import '../../App.css';

// Import your background images
import img1 from '../../assets/img1.jpg';

const slides = [
  {
    title: 'SERVICES',
    text: 'Our offerings are key to your marketing efforts as we strive to grow your company with advocacy and flexible execution.',
    button: 'See How',
    path: '/services',
    bg: img1,
  },
  {
    title: 'ABOUT',
    text: 'We help you sell your product or services with ease and effectiveness. We connect with your demand and always ensure our supply.',
    button: 'Learn More',
    path: '/about',
    bg: img1,
  },
  {
    title: 'CONTACT US',
    text: 'Reach out to us for innovative strategies and efficient execution.',
    button: 'Get in Touch',
    path: '/contact',
    bg: img1,
  }
];

const Carousel = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="carousel"
      style={{ backgroundImage: `url(${slides[current].bg})` }}
    >
      <div className="overlay" />
      <div className="carousel-content fade">
        <h1>{slides[current].title}</h1>
        <p>{slides[current].text}</p>
        <NavLink to={slides[current].path}>
          <button>{slides[current].button}</button>
        </NavLink>
      </div>

      <div className="carousel-arrows">
        <button onClick={() => setCurrent((current - 1 + slides.length) % slides.length)}>&lt;</button>
        <button onClick={() => setCurrent((current + 1) % slides.length)}>&gt;</button>
      </div>

      <div className="carousel-dots">
        {slides.map((_, idx) => (
          <span
            key={idx}
            className={idx === current ? 'dot active' : 'dot'}
            onClick={() => setCurrent(idx)}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;
