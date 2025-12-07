// src/components/GetInTouch.jsx
import React from "react";
import ContactForm from "../components/forms/ContactForm";

const GetInTouch = () => {
  const sectionStyle = {
    background: "#000",
    color: "#fff",
    minHeight: "100vh",
    padding: "80px 50px",
  };

  const formCard = {
    background: "#fff",
    borderRadius: "20px",
    padding: "50px",
    boxShadow: "0 10px 60px rgba(230,166,0,0.15)",
  };

  const inputStyle = {
    background: "#f8f8f8",
    border: "2px solid transparent",
    borderRadius: "10px",
    padding: "16px 20px",
    width: "100%",
  };

  const inputFocus = {
    borderColor: "#e6a600",
    background: "#fff",
  };

  const submitBtn = {
    width: "100%",
    background: "linear-gradient(135deg, #e6a600 0%, #ffbd1a 100%)",
    color: "#000",
    border: "none",
    borderRadius: "10px",
    padding: "18px 40px",
    fontSize: "1.15rem",
    fontWeight: "700",
    marginTop: "15px",
  };

  return (
    <section className="contact-section bg-black text-white">
      <div className="container h-100">
        <div className="row h-100 align-items-center gx-lg-5 gx-0">
          {/* Contact Info - Left Side */}
          <div className="col-lg-4 mb-5 mb-lg-0">
            <div className="section-header mb-4">
              <h2 className="fw-bold display-3 mb-3">
                Get in <span className="text-warning">Touch</span>
              </h2>
              <p className="lead opacity-75" style={{ maxWidth: "300px" }}>
                We're here to help and answer any questions you might have.
              </p>
            </div>

            <div className="contact-info-side">
              {[
                {
                  label: "Phone",
                  value: "+977-041-591453 / 01-5350859(60)",
                },
                {
                  label: "Location",
                  value: "Bhanuchowk-1, Dhanusha,\nJanakpurdham, Nepal",
                },
                {
                  label: "Email",
                  value: "info@starmicroinsure.com\nclaim@starmicroinsure.com",
                },
              ].map((item, index) => (
                <div
                  className="contact-item d-flex align-items-start mb-4 position-relative pb-3"
                  key={index}
                >
                  <div
                    className="position-absolute start-0 top-0 h-100"
                    style={{
                      width: "3px",
                      background:
                        "linear-gradient(180deg, #e6a600 0%, #ffbd1a 100%)",
                    }}
                  ></div>

                  <div className="contact-details ps-4">
                    <div className="contact-label text-uppercase fw-bold small opacity-75 mb-1">
                      {item.label}
                    </div>
                    <div className="touch-value fs-5 fw-medium">
                      {item.link ? (
                        <a
                          href={item.link}
                          className="text-white text-decoration-none"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span className="d-block">
                          {item.value.split("\n").map((line, i) => (
                            <span key={i}>
                              {line}
                              {i < item.value.split("\n").length - 1 && <br />}
                            </span>
                          ))}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form - Right Side */}
          <div className="col-lg-6 offset-lg-1">
            <ContactForm compact={true} tall={true} />
          </div>
        </div>
      </div>

      <style jsx>{`
        .contact-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding: 20px 0;
        }

        .contact-item {
          padding-left: 20px;
        }

        @media (max-width: 992px) {
          .contact-section {
            min-height: auto;
            padding: 50px 0;
          }

          .section-header h2 {
            font-size: 2.5rem;
          }
        }

        @media (max-width: 768px) {
          .contact-section {
            padding: 30px 0;
          }

          .section-header {
            text-align: center;
          }

          .contact-item {
            padding-left: 0 !important;
          }

          .contact-item .position-absolute {
            display: none;
          }
        }
      `}</style>
    </section>
  );
};

export default GetInTouch;
