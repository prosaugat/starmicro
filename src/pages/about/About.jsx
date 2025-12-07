import React, { useRef, useEffect } from "react";
import "./about.css";
const About = () => {
  const canvasRef = useRef(null);

  const values = [
    {
      letter: "S",
      icon: "🌱",
      title: "Sustainable",
      description:
        "We design long-term solutions that support Nepal's financial resilience and inclusive growth.",
    },
    {
      letter: "T",
      icon: "🛡️",
      title: "Trustworthy",
      description:
        "Integrity, transparency, and accountability guide every interaction with our customers.",
    },
    {
      letter: "A",
      icon: "💰",
      title: "Affordable",
      description:
        "Premiums are tailored for low-income households and small businesses, making insurance accessible.",
    },
    {
      letter: "R",
      icon: "🤝",
      title: "Reliable",
      description:
        "Fast, fair, and dependable claim settlements build lasting trust in every community we serve.",
    },
  ];

  const timelineItems = [
    {
      date: "2080 B.S.",
      title: "Official Licensing",
      description:
        "Received license from the Nepal Insurance Authority, marking the beginning of our official journey to serve the nation.",
    },
    {
      date: "Foundation",
      title: "A Mission for Inclusion",
      description:
        "Established with a capital structure of NPR 750 Million specifically to serve underserved communities and grassroots levels.",
    },
    {
      date: "Partnerships",
      title: "Strategic Alliances",
      description:
        "Secured reinsurance partnerships with Nepal Re and Himalayan Re to ensure absolute reliability and financial strength.",
    },
    {
      date: "Today",
      title: "Expanding Horizons",
      description:
        "Rapidly growing our branch network and digital footprint to reach every province and protect every household.",
    },
  ];
  // Star animation effect (unchanged from previous implementation)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let stars = [];
    const numStars = 150; // Increased number of stars
    const maxDistance = 180; // Increased connection distance
    const connectChance = 0.25; // Higher chance of connections

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      generateStars();
    };

    const generateStars = () => {
      stars = [];
      for (let i = 0; i < numStars; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 1.2 + 0.3,
          brightness: Math.random() * 0.7 + 0.3,
          speed: Math.random() * 0.05 + 0.01,
          angle: Math.random() * Math.PI * 2,
          opacity: Math.random(),
          pulse: Math.random() * 100,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections with higher visibility
      ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
      ctx.lineWidth = 1; // Thicker lines

      for (let i = 0; i < stars.length; i++) {
        for (let j = i + 1; j < stars.length; j++) {
          const dx = stars[i].x - stars[j].x;
          const dy = stars[i].y - stars[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance && Math.random() < connectChance) {
            const opacity = (1 - distance / maxDistance) * 0.35; // Higher opacity
            ctx.strokeStyle = `rgba(230, 166, 0, ${opacity * 0.8})`; // Golden connections
            ctx.beginPath();
            ctx.moveTo(stars[i].x, stars[i].y);
            ctx.lineTo(stars[j].x, stars[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw stars with higher brightness
      stars.forEach((star) => {
        star.pulse += star.speed * 1.5;
        const pulseScale = 0.7 + Math.sin(star.pulse) * 0.3;
        const twinkle =
          0.8 + Math.sin(Date.now() * 0.002 * star.speed + star.angle) * 0.2;

        // Golden stars with white glow
        const starColor = Math.random() > 0.7 ? "255, 255, 255" : "230, 166, 0";
        const glowSize = star.radius * pulseScale * 2;

        // Glow effect
        const glow = ctx.createRadialGradient(
          star.x,
          star.y,
          0,
          star.x,
          star.y,
          glowSize
        );
        glow.addColorStop(
          0,
          `rgba(${starColor}, ${star.brightness * twinkle * 0.5})`
        );
        glow.addColorStop(1, "rgba(230, 166, 0, 0)");

        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(star.x, star.y, glowSize, 0, Math.PI * 2);
        ctx.fill();

        // Star core
        ctx.fillStyle = `rgba(${starColor}, ${
          star.brightness * twinkle * pulseScale
        })`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius * pulseScale, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    const init = () => {
      resizeCanvas();
      window.addEventListener("resize", resizeCanvas);
      draw();
    };

    init();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="about-page">
      {/* Hero Section with Star Animation */}
      <section className="about-hero position-relative text-white d-flex align-items-center justify-content-center overflow-hidden">
        <div className="map-overlay position-absolute top-0 start-0 w-100 h-100"></div>

        <canvas
          ref={canvasRef}
          className="constellation-canvas position-absolute top-0 start-0 w-100 h-100"
          aria-hidden="true"
        ></canvas>

        <div className="about-content text-center position-relative z-2 px-3">
          <h1 className="about-title display-2 fw-black mb-4">
            Expanding Financial Security to Every Corner of Nepal
          </h1>
          <p className="about-subtitle fs-5 text-light">
            Protecting lives and properties with affordable, simple, and
            reliable coverage.
          </p>
        </div>
      </section>

      {/* Company Overview - Updated to match reference design */}
      <section className="overview-section py-5 py-lg-6 bg-white">
        <div className="container">
          <h2 className="section-title text-center mb-5">Company Overview</h2>
          <div className="overview-content rounded-4 p-5 p-md-6 shadow-sm">
            <p className="overview-text mb-4">
              Established with the vision of expanding insurance accessibility
              across every corner of Nepal,{" "}
              <strong>Star Micro Insurance Company Limited</strong> is a
              licensed non-life micro insurance company approved by the Nepal
              Insurance Authority in Ashoj 2080 B.S.
            </p>
            <p className="overview-text mb-4">
              We were founded with a strong commitment to promote, develop, and
              manage micro insurance in Nepal, ensuring that low-income
              individuals, small entrepreneurs, and medium-sized enterprises can
              access affordable, simple, and reliable insurance services that
              safeguard their lives and properties.
            </p>
            <p className="overview-text mb-5">
              Backed by over two decades of combined experience in the insurance
              sector, our dedicated team is expanding branch networks and
              delivering trusted services throughout Nepal.
            </p>

            <div className="row g-4 highlight-stats mt-5">
              <div className="col-md-4">
                <div className="stat-box h-100">
                  <div className="stat-number fs-1 fw-bold text-warning">
                    NPR 750M
                  </div>
                  <div className="stat-label text-muted fw-semibold">
                    Authorized Capital
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="stat-box h-100">
                  <div className="stat-number fs-1 fw-bold text-warning">
                    2080 B.S.
                  </div>
                  <div className="stat-label text-muted fw-semibold">
                    Established (Ashoj)
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="stat-box h-100">
                  <div className="stat-number fs-1 fw-bold text-warning">
                    20+ Years
                  </div>
                  <div className="stat-label text-muted fw-semibold">
                    Combined Experience
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="values-section py-5 py-md-6">
        <div className="container">
          <div className="text-center mb-5 mb-md-6">
            <h2 className="display-5 fw-bold text-white">Our Core Values</h2>
            <p className="text-white mx-auto" style={{ maxWidth: "600px" }}>
              The principles that drive every decision we make.
            </p>
          </div>

          <div className="row g-4">
            {" "}
            {values.map((value, idx) => (
              <div className="col-12 col-md-6 col-lg-3" key={idx}>
                <div className="value-tile h-100 d-flex flex-column align-items-center text-center">
                  <div className="bg-letter">{value.letter}</div>
                  <span className="val-icon d-block mb-3">{value.icon}</span>
                  <h3 className="val-title fw-bold mb-3">{value.title}</h3>
                  <p className="val-desc flex-grow-1">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline (unchanged) */}
      <section className="py-5" style={{ backgroundColor: "#f9f9f9" }}>
        <div className="container">
          <div className="text-center mb-5">
            <span
              className="text-warning fw-bold text-uppercase"
              style={{ letterSpacing: "2px" }}
            >
              Milestones
            </span>
            <h2 className="mt-2" style={{ fontSize: "2.5rem" }}>
              Our Journey
            </h2>
          </div>

          <div
            className="position-relative mx-auto"
            style={{ maxWidth: "1000px" }}
          >
            {/* Vertical Line */}
            <div
              className="position-absolute top-0 bottom-0"
              style={{
                width: "2px",
                background:
                  "linear-gradient(to bottom, transparent, #e6a600 20%, #e6a600 80%, transparent)",
                left: "50%",
                transform: "translateX(-50%)",
              }}
            ></div>

            {timelineItems.map((item, index) => (
              <div className="position-relative mb-5" key={index}>
                {/* Icon */}
                <div
                  className="position-absolute rounded-circle"
                  style={{
                    width: "40px",
                    height: "40px",
                    backgroundColor: "#e6a600",
                    border: "4px solid white",
                    boxShadow: "0 0 0 4px rgba(230, 166, 0, 0.2)",
                    zIndex: 1,
                  }}
                ></div>

                {/* Content Card */}
                <div
                  className="bg-white p-4 rounded-3 position-relative"
                  style={{
                    boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
                    borderLeft: "4px solid #e6a600",
                  }}
                >
                  <span
                    className="d-block mb-2"
                    style={{
                      fontSize: "0.85rem",
                      fontWeight: "700",
                      color: "#e6a600",
                      textTransform: "uppercase",
                    }}
                  >
                    {item.date}
                  </span>
                  <h3 className="h5 fw-bold mb-3">{item.title}</h3>
                  <p className="mb-0">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
