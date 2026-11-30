import propertyImage from "../assets/images/property-purchase.png";
import ctaImage from "../assets/images/cta-optimization.png";
import landingImage from "../assets/images/landing-efficiency.png";
import socialImage from "../assets/images/social-proof.png";
import mobileImage from "../assets/images/mobile-friendly.png";

const features = [
  {
    image: ctaImage,
    title: "Call-to-Action Optimization",
    description:
      "Our carefully crafted CTAs guide potential buyers through the property journey, enhancing engagement and conversion rates."
  },
  {
    image: landingImage,
    title: "Landing Page Efficiency",
    description:
      "Tailored landing pages provide seamless user experiences and clear pathways for inquiry submission."
  },
  {
    image: socialImage,
    title: "Social Proof Utilization",
    description:
      "Leverage testimonials and success stories to build trust and credibility."
  },
  {
    image: mobileImage,
    title: "Mobile-Friendly Experience",
    description:
      "Responsive design ensures a seamless browsing experience across all devices."
  }
];

function PropertyConversions() {
  return (
    <section className="conversion-section">
      <div className="container">

        {/* Section Heading */}
        <div className="section-heading">
          <h2>Driving Property Inquiries to Conversions</h2>
          <p>Streamlined Strategies for Real Estate Success</p>
        </div>

        {/* Conversion Hero */}
        <div className="conversion-hero">

          <div className="conversion-image">
            <img
              src={propertyImage}
              alt="Optimized Path to Property Purchase"
            />
          </div>

          <div className="conversion-content">
            <h3>Optimized Path to Property Purchase</h3>

            <p>
              In the dynamic realm of real estate, the journey
              from a property inquiry to a successful conversion
              demands a well-crafted approach. At Osumare, we
              specialize in guiding potential buyers through
              this journey seamlessly, maximizing inquiries
              turned conversions with expert strategies.
            </p>

            <a href="#contact" className="primary-btn">
              Get started
            </a>
          </div>

        </div>

        {/* Conversion Features */}
        <div className="section-heading feature-heading">
          <h2>Driving Property Inquiries to Conversions</h2>
        </div>

        {/* Feature Cards */}
        <div className="conversion-grid">

          {features.map((feature, index) => (
            <div className="conversion-card" key={index}>

              <div className="service-icon">
                <img
                  src={feature.image}
                  alt={feature.title}
                />
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default PropertyConversions;