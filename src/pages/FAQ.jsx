// src/pages/FAQ.jsx
import React from "react";


const faqs = [ /* same as before */ ];

const FAQ = () => {
  return (
    <div className="faq-page container py-5">
      <h2 className="faq-page__title text-center mb-5 fw-bold">Frequently Asked Questions</h2>
      <div className="accordion" id="faqAccordion">
        {faqs.map((faq, i) => (
          <div className="faq-page__item accordion-item mb-3 shadow-sm" key={i}>
            <h2 className="accordion-header" id={`heading${i}`}>
              <button
                className={`accordion-button ${i !== 0 ? "collapsed" : ""}`}
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#collapse${i}`}
                aria-expanded={i === 0}
                aria-controls={`collapse${i}`}
              >
                {faq.question}
              </button>
            </h2>
            <div
              id={`collapse${i}`}
              className={`accordion-collapse collapse ${i === 0 ? "show" : ""}`}
              aria-labelledby={`heading${i}`}
              data-bs-parent="#faqAccordion"
            >
              <div className="accordion-body">{faq.answer}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;