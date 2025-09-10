import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import '../../App.css'; // your custom styles

// Import your logo images
import logo1 from '..//..//assets/logo1.png';
import logo2 from '..//..//assets/logo2.png';
import logo3 from '..//..//assets/logo3.png';
import logo4 from '..//..//assets/logo4.png';
import logo5 from '..//..//assets/logo5.png';
import logo6 from '..//..//assets/logo6.png';
import logo7 from '..//..//assets/logo7.jpeg';
import logo8 from '..//..//assets/logo8.png';
import logo9 from '..//..//assets/logo9.png';
import logo10 from '..//..//assets/logo10.png';




const clientLogos = [logo1, logo2, logo3, logo4, logo5, logo6, logo7, logo8, logo9, logo10];

const ClientCarousel = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 1000,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 4 }
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 3 }
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 2 }
      }
    ]
  };

  return (
    <div className="client-carousel-container">
      <h2 className="carousel-title">Trusted by Leading Brands
</h2>
      <p>
        We've partnered with India's most respected brands to deliver exceptional BTL marketing campaigns.
      </p>
      <Slider {...settings}>
        {clientLogos.map((logo, index) => (
          <div key={index} className="client-logo-slide">
            <img src={logo} alt={`Client ${index + 1}`} />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default ClientCarousel;
