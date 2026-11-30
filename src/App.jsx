import Header from './components/Header'
import DigitalMastery from './components/DigitalMastery'
import ServiceOfferings from './components/ServiceOfferings'
import DigitalLandscape from './components/DigitalLandscape'
import PropertyConversions from './components/PropertyConversions'
import Expertise from './components/Expertise'
import PeaceOfMind from './components/PeaceOfMind'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'

import './App.css'

function App() {
  return (
    <>
      <Header />

      <main>
        {/* Hero Section */}
        <section className="hero-section" id="home">
          <h1>
            Elevate <span>Real Estate Success</span> with
            <br />
            Osumare's Digital Expertise
          </h1>

          <p>
            Tailored Solutions for Thriving in the Digital Real Estate Landscape
          </p>

          <a href="#contact" className="primary-btn">
            Get started
          </a>

          <div className="hero-illustration">
  <img
    src="/src/assets/images/hero-image.png"
    alt="Osumare Real Estate"
  />
</div>
        </section>

        {/* All Main Sections */}
        <DigitalMastery />
        <ServiceOfferings />
        <DigitalLandscape />
        <PropertyConversions />
        <Expertise />
        <PeaceOfMind />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default App