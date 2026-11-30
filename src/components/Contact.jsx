function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="container">

        <div className="section-heading">
          <h2>Connect with Our Digital Marketing Experts</h2>
          <p>
            Reach Out for Tailored Strategies and Results-Driven Solutions.
            Let's Elevate Your Online Presence Together.
          </p>
        </div>

        <form className="contact-form"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Thank you! Your message has been received.");
          }}
        >
          <div className="form-fields">

            <div>
              <label>Name</label>
              <input type="text" placeholder="Enter your name" required />
              
              <label>Phone</label>
              <input type="tel" placeholder="Enter your phone" required />

              <label>Email</label>
              <input type="email" placeholder="Enter your email" required />
            </div>

            <div>
              <label>Message</label>
              <textarea placeholder="Enter your message" required />
            </div>

          </div>

          <button type="submit" className="primary-btn">
            Get started
          </button>
        </form>

      </div>
    </section>
  );
}

export default Contact;