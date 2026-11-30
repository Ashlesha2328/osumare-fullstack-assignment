import landscapeImage from "../assets/images/landscape-image.png";

const insights = [
  {
    icon: "📊",
    title: "Market Trends Analysis",
    description: "Predict insights to guide real estate strategies."
  },
  {
    icon: "🎯",
    title: "Targeted Buyer Persona",
    description: "Understand and connect with your ideal property buyers."
  },
  {
    icon: "🔍",
    title: "Competitor Insights",
    description: "Stand out in the property market with informed strategies."
  },
  {
    icon: "🖼️",
    title: "Visual Content Appeal",
    description: "Captivate viewers with appealing visuals and immersive experiences."
  }
];

function DigitalLandscape() {
  return (
    <section className="landscape-section">
      <div className="container">

        <div className="section-heading">
          <h2>Navigating Real Estate's Digital Landscape</h2>
          <p>Insights for Real Estate Marketing Advantage</p>
        </div>

        <div className="landscape-container">

          {/* Left Side Insights */}
          <div className="insights-list">
            {insights.map((item, index) => (
              <div className="insight-card" key={index}>
                <span>{item.icon}</span>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Side Image */}
          <div className="landscape-image">
            <img
              src={landscapeImage}
              alt="Real Estate Digital Marketing Expert"
            />
          </div>

        </div>
      </div>
    </section>
  );
}

export default DigitalLandscape;