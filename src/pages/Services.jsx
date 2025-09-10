import "./Services.css";
import manpower from '../assets/manpower.png'
import tech from '../assets/tech.png'
import marketing from '../assets/marketing.png'


export const Services = () => {
  return (
    <section className="services-section">
      <h2 className="services-title">Solutions We Provide</h2>

      <div className="services-grid">
        {/* Card 1 */}
        <div className="service-card">
          <div className="service-icon">
            <img src={manpower} alt="Manpower Icon" />
          </div>
          <h3>Manpower Outsourcing</h3>
          <ul>
            <li>Blue Collar Staffing </li>
            <li>Field-Managed Services</li>
            <li>Payroll Contract Staffing</li>
            <li>Permanent Recruitment</li>
            <li>Sales and Beat Training</li>
          </ul>
        </div>

        {/* Card 2 */}
        <div className="service-card">
          <div className="service-icon">
            <img src= {tech} alt="Technology Icon" />
          </div>
          <h3>Technology Services</h3>
          <ul>
            <li>Field Force Automation</li>
            <li>Geo-tagged Attendance & Leave Tracking</li>
            <li>Real-Time Sales Tracking </li>
            <li>Market Data Capture</li>
            <li>MIS Reporting & Analytics</li>
          </ul>
        </div>

        {/* Card 3 */}
        <div className="service-card">
          <div className="service-icon">
            <img src={marketing} alt="Marketing Icon" />
          </div>
          <h3>Trade Marketing Solutions</h3>
          <ul>
            <li>Market Activations</li>
            <li>Visual Merchandising</li>
            <li>Retail Audits</li>
            <li>Loyalty Programs</li>
          </ul>
        </div>
      </div>
    </section>
  );
};








// const service = [
//   {
//     title: "Manpower Outsourcing",
//     description:
//       "We provide skilled blue-collar staffing, payroll contract staffing, and permanent recruitment tailored to your industry needs. Our field-managed services ensure seamless workforce deployment and training.",
//   },
//   {
//     title: "Technology Services (SaaS)",
//     description:
//       "Specialized programs for residential welfare associations and society-level promotional activities.",
//   },
//   {
//     title: "Promoter & Field Staffing",
//     description:
//       "Our SaaS platform enables real-time field force automation, geo-tagged attendance tracking, and advanced analytics — helping you make data-driven decisions on the go.",
//   },
//   {
//     title: "Trade Marketing Solutions",
//     description:
//       "From retail audits to loyalty programs, we help brands activate markets through visual merchandising, customer engagement, and performance-focused marketing campaigns.",
//   }

// export const Services = () => {
//   return (
//     <section className="services-section">
//       <div className="services-header">
//         <h2>Our Services</h2>
//         <p>
//           Comprehensive BTL marketing solutions designed to maximize your brand's impact and reach across India.
//         </p>
//       </div>
//       <div className="services-grid">
//         {service.map((service, index) => (
//           <div className="service-card" key={index}>
//             <h3>{service.title}</h3>
//             <p>{service.description}</p>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

