import effectiveCtas from "../assets/images/effective-ctas.png";
import conversionLanding from "../assets/images/conversion-landing.png";
import trustBuilding from "../assets/images/trust-building.png";
import mobileFirst from "../assets/images/mobile-first.png";

const expertise = [
  {
    image: effectiveCtas,
    title: "Effective CTAs",
    description:
      "See how our strategic CTAs drove a significant increase in property inquiries and accelerated sales for a real estate agency."
  },
  {
    image: conversionLanding,
    title: "Conversion-Optimized Landing Pages",
    description:
      "Explore a case study where our landing page optimization increased property lead conversion rates by 30%."
  },
  {
    image: trustBuilding,
    title: "Trust Building with Social Proof",
    description:
      "Discover how leveraging client testimonials boosted buyer confidence, leading to higher conversion rates."
  },
  {
    image: mobileFirst,
    title: "Mobile-First Success",
    description:
      "Learn how our mobile-responsive design approach resulted in a 25% increase in inquiries from mobile users."
  }
];

function Expertise() {
  return (
    <section className="expertise-section">
      <div className="container">

        <div className="section-heading">
          <h2>Our Expertise in Action</h2>
        </div>

        <div className="expertise-grid">
          {expertise.map((item, index) => (
            <div className="expertise-card" key={index}>

              <div className="expertise-icon">
                <img src={item.image} alt={item.title} />
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Expertise;