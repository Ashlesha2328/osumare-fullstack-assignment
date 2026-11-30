function Footer() {
  return (
    <footer className="footer-section" id="footer">
      <div className="container footer-container">

        {/* Company Details */}
        <div className="footer-company">
          <h2 className="footer-logo">
            <span className="logo-circle">O</span>
            Osumare
          </h2>

          <p>
            The best digital marketing agency in Pune
            with a proven track record of consistently
            delivering quality service.
          </p>

          <h3>Address</h3>
          <p>
            Survey No. 43, Pathare Thube Nagar,
            Nagar Road, Kharadi, Pune-14,
            Maharashtra, India.
          </p>

          <h3>Contacts</h3>
          <p>✉ hello@osumare.in</p>
          <p>☎ +91 98765 43210</p>
        </div>

        {/* Menu */}
        <div className="footer-menu">
          <h3>Menu</h3>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#blog">Blog</a>
          <a href="#career">Career</a>
        </div>

        {/* Social Links */}
        <div className="footer-social">
          <h3>Social</h3>

          <div className="social-icons">
            <a href="https://x.com" target="_blank" rel="noreferrer">X</a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer">f</a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer">▶</a>
            <a href="https://pinterest.com" target="_blank" rel="noreferrer">P</a>
            <a href="https://whatsapp.com" target="_blank" rel="noreferrer">☎</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">◎</a>
          </div>
        </div>

      </div>

      <p className="copyright">
        © 2026 Osumare. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;