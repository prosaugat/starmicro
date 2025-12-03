// src/pages/FAQ.jsx

import React, { useState, useEffect } from 'react';
import '../styles/pages/FAQ.css'
import HeroSection from '../components/HeroSection';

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
    answer: "All official updates, public notices, and announcements are published on our website's notice popup section and in the News page."
  }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredFaqs, setFilteredFaqs] = useState(faqs);
  const [showNoResults, setShowNoResults] = useState(false);

  // Add the toggleAccordion function
  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredFaqs(faqs);
      setShowNoResults(false);
      return;
    }

    const results = faqs.filter(faq =>
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (typeof faq.answer === 'string'
        ? faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
        : JSON.stringify(faq.answer).toLowerCase().includes(searchTerm.toLowerCase()))
    );

    setFilteredFaqs(results);
    setShowNoResults(results.length === 0);
  }, [searchTerm]);

  const renderAnswer = (answer) => {
    if (typeof answer === 'string') {
      return <p className="fs-body">{answer}</p>;
    }

    if (Array.isArray(answer)) {
      const [firstPart, list, lastPart] = answer;

      return (
        <div>
          {firstPart && <p className="fs-body">{firstPart}</p>}

          {Array.isArray(list) && (
            <ul className="ps-4 mb-0">
              {list.map((item, idx) => (
                <li key={idx} className="fs-small mb-md">{item}</li>
              ))}
            </ul>
          )}

          {lastPart && <p className="fs-body">{lastPart}</p>}
        </div>
      );
    }

    return <p className="fs-body">{JSON.stringify(answer)}</p>;
  };

  return (
    <div className="bg-light py-md min-vh-100"style={{
      marginTop:'50px'
    }}>
      <HeroSection
        title="How can we help?"
        subtitle='Answers to common questions about Star Micro Insurance services, claims, and payments.'
        backgroundColor="#e6a600"
        minHeight="300px"
      >
        <div className="search-wrapper mx-auto mb-md" style={{ maxWidth: '600px', position: "relative" }}>
          <input
            type="text"
            className="search-input form-control form-control-lg rounded-pill py-2 px-5 fs-body"
            placeholder="Search for a question..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <svg
            className="search-icon position-absolute top-50 start-0 translate-middle-y ms-3"
            width="24"
            height="24"
            viewBox="0 0 24 24"
          >
            <path d="M21.71 20.29l-5.01-5.01C17.54 13.68 18 11.91 18 10c0-4.41-3.59-8-8-8S2 5.59 2 10s3.59 8 8 8c1.91 0 3.68-.46 5.28-1.3l5.01 5.01c.39.39 1.02.39 1.41 0 .39-.39.39-1.02 0-1.41zM10 16c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z" />
          </svg>
        </div>
      </HeroSection>

      <div className="container">
        <div className="text-center mb-md">
          <h1 className="fs-h1 fw-bold mb-md"></h1>
          <p className="lead text-muted w-md-75 mx-auto fs-body">

          </p>
        </div>



        <div className="faq-container">
          {filteredFaqs.map((faq, index) => (
            <div
              key={index}
              className={`faq-item card border-0 shadow-sm mb-md overflow-hidden ${activeIndex === index ? 'active' : ''}`}
            >
              <div
                className="faq-question card-header bg-white border-0 py-3 px-4 d-flex justify-content-between align-items-center"
                onClick={() => toggleAccordion(index)}
                style={{ cursor: 'pointer' }}
              >
                <h5 className="mb-0 fs-h4 fw-semibold">{faq.question}</h5>
                <div className="toggle-icon">
                  <div className="toggle-line horizontal"></div>
                  <div className="toggle-line vertical"></div>
                </div>
              </div>
              <div
                className={`faq-answer card-body p-0 overflow-hidden ${activeIndex === index ? 'show' : ''}`}
                style={{ maxHeight: activeIndex === index ? '1000px' : '0', transition: 'max-height 0.4s ease-out' }}
              >
                <div className="p-md pt-0">
                  {renderAnswer(faq.answer)}
                </div>
              </div>
            </div>
          ))}
        </div>

        {showNoResults && (
          <div className="no-results text-center py-md">
            <p className="fs-body">No questions found matching your search.</p>
          </div>
        )}

        <div className="contact-box rounded-4 p-md text-center text-white my-md"
          style={{ background: 'linear-gradient(135deg, #e6a600 0%, #ffbd1a 100%)' }}>
          <h3 className="h3 fw-bold mb-md">Still have questions?</h3>
          <p className="mb-md fs-body">Our support team is just a call away.</p>
          <a href="/contact" className="contact-button btn btn-light fw-bold px-5 py-2 rounded-pill fs-body">
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
};

export default FAQ;