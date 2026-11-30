import { useState } from "react";

const questions = [
  {
    question: "How does Osumare measure campaign success?",
    answer: "We track website traffic, leads, conversions and return on investment to measure campaign performance."
  },
  {
    question: "What digital marketing services do you offer?",
    answer: "We offer SEO, PPC advertising, social media marketing, content marketing and website design."
  },
  {
    question: "How can digital marketing help real estate businesses?",
    answer: "Digital marketing helps real estate businesses reach potential buyers, generate quality leads and increase property sales."
  },
  {
    question: "How do you optimize landing pages?",
    answer: "We improve page design, content, loading speed and call-to-action buttons to increase conversions."
  }
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(2);

  const handleToggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <div className="container">

        <div className="section-heading">
          <h2>Frequently Asked Questions</h2>
          <p>
            Pinpoint your audience with precision,
            ensuring your marketing efforts reach those
            most likely to engage with your brand.
          </p>
        </div>

        <div className="faq-list">
          {questions.map((item, index) => (
            <div
              className={`faq-item ${activeIndex === index ? "active" : ""}`}
              key={index}
            >
              <button
                className="faq-question"
                onClick={() => handleToggle(index)}
              >
                <span>{index + 1}. {item.question}</span>
                <span className="faq-arrow">
                  {activeIndex === index ? "⌃" : "⌄"}
                </span>
              </button>

              {activeIndex === index && (
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FAQ;