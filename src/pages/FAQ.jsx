import React from "react";
import SEO from '../components/SEO';

const faqs = [
  {
    question: "What is Star Micro Insurance Company Limited?",
    answer: "Star Micro Insurance Company Limited is a non-life insurance company dedicated to providing accessible and affordable insurance solutions to individuals, small businesses, and communities across Nepal."
  },
  {
    question: "What types of insurance do you offer?",
    answer: [
      "We provide a wide range of non-life insurance products, including:",
      ["Property Micro Insurance", "Motor Micro Insurance", "Burglary Insurance", "Personal Accident Insurance"]
    ]
  },
  {
    question: "Where can I buy an insurance policy?",
    answer: [
      "You can purchase insurance from:",
      ["Any of our branch offices across Nepal", "Authorized agents and partners", "Or through our official website"],
      "Our representatives are always available to help you choose the right coverage for your needs."
    ]
  },
  {
    question: "How can I pay my insurance premium?",
    answer: [
      "You can pay your premium:",
      ["In cash or cheque at any Star Micro Insurance branch", "Through authorized payment partners", "Via online or mobile banking (where available)"]
    ]
  },
  {
    question: "What happens if I miss my premium payment date?",
    answer: "If you miss your payment date, your policy may lapse or temporarily lose coverage. Please contact our branch or agent immediately to reinstate your policy or renew your coverage."
  },
  {
    question: "How can I renew my insurance policy?",
    answer: "You can renew your policy easily by visiting your nearest branch, contacting your agent, or submitting a renewal request through our website before the expiry date."
  },
  {
    question: "Can I change or update my policy details after purchase?",
    answer: "Yes. You can request changes such as address, contact details, or coverage adjustments by submitting a written request at your nearest branch office."
  },
  {
    question: "How do I file an insurance claim?",
    answer: [
      "You can report a claim by:",
      ["Visiting our nearest branch", "Calling or emailing our claims department", "Filling out the online claim form on our website"],
      "Our claim team will guide you through the required steps and documentation."
    ]
  },
  {
    question: "What documents are required for a claim?",
    answer: [
      "Required documents vary depending on the type of insurance, but typically include:",
      ["Policy Copy", "Claim Intimation Form", "Police/Incident Report (if applicable)", "Photographs or evidence of damage", "Repair estimates or bills"]
    ]
  },
  {
    question: "How long does it take to settle a claim?",
    answer: "Most claims are processed as quickly as possible after all required documents are submitted and verified. The duration may vary depending on the nature and complexity of the claim."
  },
  {
    question: "What does micro insurance mean?",
    answer: "Micro insurance is designed to provide affordable insurance coverage to individuals and small businesses who may not have access to traditional insurance. It helps protect against risks like property loss, accidents, and damages, with low premiums and simple procedures."
  },
  {
    question: "Does my policy cover natural disasters like flood or earthquake?",
    answer: "Coverage for natural disasters depends on the specific policy terms. Please review your policy document or contact our support team for clarification."
  },
  {
    question: "How can I contact Star Micro Insurance for more information?",
    answer: [
      "You can reach us through:",
      ["Phone: +977-01-5350859/60", "Email: info@starmicroinsure.com", "Or visit your nearest branch office."]
    ]
  },
  {
    question: "How do I become an insurance agent or partner?",
    answer: [
      "If you are interested in becoming an agent or partner, please contact our Human Resource Department.",
      "We provide full training and support to help you grow with us."
    ]
  },
  {
    question: "Where can I find company updates or notices?",
    answer: "All official updates, public notices, and announcements are published on our website’s notice popup section and in the News page."
  }
];

const renderAnswer = (answer) => {
  if (typeof answer === 'string') {
    return <p className="mb-0">{answer}</p>;
  }

  return answer.map((part, idx) => {
    if (Array.isArray(part)) {
      return (
        <ul key={idx} className="mb-2 ps-4" style={{ color: 'var(--text-secondary)' }}>
          {part.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    }
    return <p key={idx} className="mb-2">{part}</p>;
  });
};

const FAQ = () => {
  return (
    <div className="page-faq">
      <SEO
        title="Frequently Asked Questions"
        description="Find answers to common questions about our insurance products and services."
      />
      <div className="container py-5" style={{ marginTop: '90px' }}>
        <h2 className="text-center mb-5 fw-bold display-5">Frequently Asked Questions</h2>
        <div className="row justify-content-center">
          <div className="col-lg-9">
            <div className="accordion" id="faqAccordion">
              {faqs.map((faq, i) => (
                <div className="accordion-item mb-3 shadow-sm border-0 rounded" key={i}>
                  <h2 className="accordion-header" id={`heading${i}`}>
                    <button
                      className={`accordion-button ${i !== 0 ? "collapsed" : ""}`}
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target={`#collapse${i}`}
                      aria-expanded={i === 0 ? "true" : "false"}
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
                    <div className="accordion-body">
                      {renderAnswer(faq.answer)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;