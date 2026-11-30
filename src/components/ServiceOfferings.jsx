const services = [
  {
    icon: "🔍",
    title: "Automotive SEO",
    description: "Drive real estate success with effective SEO strategies and better online visibility."
  },
  {
    icon: "🎯",
    title: "PPC Precision",
    description: "Maximize visibility and quality traffic with targeted paid campaigns."
  },
  {
    icon: "📱",
    title: "Social Acceleration",
    description: "Engage and influence your audience across social media platforms."
  },
  {
    icon: "📝",
    title: "Content Excellence",
    description: "Create compelling content that connects with your audience."
  },
  {
    icon: "💻",
    title: "Web Design",
    description: "Build attractive and high-performance websites for your business."
  },
  {
    icon: "📊",
    title: "Data-Driven Insights",
    description: "Leverage data to make smarter marketing decisions."
  },
  {
    icon: "⚙️",
    title: "End-to-End Solutions",
    description: "Get complete digital marketing solutions for your brand."
  },
  {
    icon: "🎬",
    title: "Video Marketing",
    description: "Use engaging videos to promote your real estate business."
  }
];

function ServiceOfferings() {
  return (
    <section className="services-section">
      <div className="container">

        <div className="section-heading">
          <h2>Our Service Offerings</h2>
          <p>
            Strategies that Drive Property Market Excellence
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>
            </div>
          ))}
        </div>

        <div className="services-button">
          <a href="#contact" className="primary-btn">
            Get started
          </a>
        </div>

      </div>
    </section>
  );
}

export default ServiceOfferings;