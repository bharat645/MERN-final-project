
import React, { useState } from "react";
import "./FAQ.css";

const faqData = [
  {
    question: "What materials are Raftaar products made from?",
    answer:
      "We use premium-quality cotton and heavyweight fabrics that offer exceptional comfort, durability, and a premium feel. Each product is designed to maintain its shape and quality after repeated wear."
  },
  {
    question: "How do I choose the right size?",
    answer:
      "Every product includes a detailed size guide to help you find the perfect fit. If you prefer an oversized look, simply choose your regular size."

  },
  {
    question: "Are your hoodies and T-shirts unisex?",
    answer:
      "Yes! Our hoodies and T-shirts are designed to be unisex. Anyone can wear them and enjoy the comfort and style of RAFTAAR.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <h2 className="faq-title">FAQs</h2>

      <div className="faq-container">
        {faqData.map((faq, index) => (
          <div className="faq-item" key={index}>
            <button
              className="faq-question"
              onClick={() => toggleFAQ(index)}
              aria-expanded={openIndex === index}
            >
              <span>{faq.question}</span>

              <span
                className={`faq-arrow ${openIndex === index ? "active" : ""
                  }`}
              >
                ⌄
              </span>
            </button>

            {openIndex === index && (
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
