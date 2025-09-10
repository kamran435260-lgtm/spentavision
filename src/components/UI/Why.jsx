import './Why.css';
import exp from '../../assets/Experience.jpg';
import deploy from '../../assets/photohero.jpg'; // ✅ Import this too

const features = [
  {
    title: '20+ Years of Excellence',
    image: exp,
  },
  {
    title: 'Pan-India Presence across 20+ States',
    image: exp,
  },
  {
    title: 'Trusted by Top Brands across multiple industries',
    image: exp,
  },
  {
    title: 'Specialized Talent Deployment in Sales, Marketing, Promotions, Delivery, and Retail Operations',
    image: deploy, // ✅ Use imported image
  },
];

export const Why = () => {
  console.log("Why component rendered"); // ✅ Debug
  return (
    <section className="why-section">
      <h2 className="why-title">Why Choose Spenta</h2>
      <div className="why-carousel">
        {features.map((item, index) => (
          <div className="why-card" key={index}>
            <img src={item.image} alt={item.title} className="why-icon" />
            <p className="why-text">{item.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
















// // WhyChooseSpentaVision.jsx

// import './Why.css'

// const featureData = [
//   {
//     icon: '🎖️',
//     title: '20+ Years Experience',
//     description: 'Two decades of proven expertise in BTL marketing and campaign execution across India.',
//   },
//   {
//     icon: '📍',
//     title: 'Pan-India Coverage',
//     description: 'Extensive network across 20+ Indian states with local market knowledge and presence.',
//   },
//   {
//     icon: '📊',
//     title: 'Real-Time Reporting',
//     description: 'Advanced HRMS app with geo-tagged reporting and live campaign tracking capabilities.',
//   },
//   {
//     icon: '👥',
//     title: 'Field Team Ownership',
//     description: 'Dedicated, trained field teams who understand your brand and deliver consistent results.',
//   },
//   {
//     icon: '🎧',
//     title: 'Dedicated Project Managers',
//     description: 'Assigned project managers ensuring seamless communication and campaign execution.',
//   },
// ];

// export default function Why() {
//   return (
//     <section className="whyspenta-section">
//       <h2 className="whyspenta-title">Why Choose Spenta Vision?</h2>
//       <p className="whyspenta-description">
//         Our unique combination of experience, technology, and nationwide presence makes us the ideal BTL marketing partner.
//       </p>
//       <div className="whyspenta-features">
//         {featureData.slice(0, 3).map((feature, idx) => (
//           <div className="whyspenta-card" key={idx}>
//             <div className="whyspenta-icon">{feature.icon}</div>
//             <h3 className="whyspenta-card-title">{feature.title}</h3>
//             <p className="whyspenta-card-description">{feature.description}</p>
//           </div>
//         ))}
//       </div>
//       <div className="whyspenta-features">
//         {featureData.slice(3).map((feature, idx) => (
//           <div className="whyspenta-card" key={idx}>
//             <div className="whyspenta-icon">{feature.icon}</div>
//             <h3 className="whyspenta-card-title">{feature.title}</h3>
//             <p className="whyspenta-card-description">{feature.description}</p>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }
