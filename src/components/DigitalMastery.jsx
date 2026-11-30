import masteryImage from "../assets/images/mastery-image.png";

function DigitalMastery() {
  return (
    <section className="mastery-section" id="about">
      <div className="container mastery-container">

        {/* Left Side Image */}
        <div className="mastery-image">
          <img
            src={masteryImage}
            alt="Digital Real Estate Growth"
          />
        </div>

        {/* Right Side Content */}
        <div className="mastery-content">

          <h2>
            Real Estate-Focused Digital Mastery
          </h2>

          <h3>
            Unlock the Potential of Digital Real Estate Excellence
          </h3>

          <p>
            At Osumare, we understand that the real
            estate landscape demands a digital presence
            that aligns with the intricacies of property
            marketing. Our range of specialized services
            is meticulously designed to catapult your
            brand's success in the ever-evolving digital
            property market.
          </p>

          <a href="#contact" className="primary-btn">
            Get started
          </a>

        </div>

      </div>
    </section>
  );
}

export default DigitalMastery;