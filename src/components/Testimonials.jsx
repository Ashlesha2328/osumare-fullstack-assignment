import testimonialVideo from "../assets/images/testimonial-video.png";
import testimonialProfile from "../assets/images/testimonial-profile.png";

function Testimonials() {
  return (
    <section className="testimonial-section">
      <div className="container">

        <div className="section-heading">
          <h2>What Our Pharma Partners Say</h2>
          <p>Driving Transformations, One Brand at a Time</p>
        </div>

        <div className="testimonial-card">

          <div className="testimonial-video">
            <div className="video-placeholder">
              <img
                src={testimonialVideo}
                alt="Client testimonial"
              />
              <span>▶</span>
            </div>
          </div>

          <div className="testimonial-content">
            <div className="client-info">
              <div className="client-avatar">
                <img
                  src={testimonialProfile}
                  alt="Tobish Khan"
                />
              </div>

              <h3>Tobish Khan</h3>
              <span className="quote-icon">❞</span>
            </div>

            <p>
              Osumare's expertise in pharma marketing
              is unparalleled. Their strategies helped
              us navigate complex regulations while
              driving remarkable growth.
            </p>
          </div>

        </div>

        <div className="testimonial-arrows">
          <button aria-label="Previous">←</button>
          <button aria-label="Next">→</button>
        </div>

      </div>
    </section>
  );
}

export default Testimonials;