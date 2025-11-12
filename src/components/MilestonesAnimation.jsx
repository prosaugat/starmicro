import React, { useEffect, useRef } from 'react';
import logo from '../assets/images/logo.png';
import branches from '../assets/building-check.svg';
import rupee from '../assets/currency-rupee.svg';
import pay from '../assets/credit-card.svg';
import policy from '../assets/file-earmark-text.svg';
import agents from '../assets/people.svg';

const MilestonesAnimation = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    // Set canvas size to match its display size
    const resizeCanvas = () => {
      const displayWidth = canvas.clientWidth;
      const displayHeight = canvas.clientHeight;
      
      if (canvas.width !== displayWidth || canvas.height !== displayHeight) {
        canvas.width = displayWidth;
        canvas.height = displayHeight;
      }
    };

    // Particle class
    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1; // Size between 1-4
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.color = `rgba(230, 166, 0, ${Math.random() * 0.4 + 0.2})`; // Gold color with varying opacity
        this.originalSize = this.size;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Bounce off edges
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;

        // Pulsating effect
        this.size = this.originalSize + Math.sin(Date.now() * 0.001) * 0.5;
      }

      draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const particles = [];
    const particleCount = 100; // Number of particles

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Animation loop
    const animate = () => {
      resizeCanvas(); // Handle resize
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw particles
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const milestones = [
    { label: 'Total Business', value: '18 Cr. +', icon: rupee },
    { label: 'Number of Policies', value: '86,000+', icon: policy },
    { label: 'Claim Paid', value: '1 Cr. +', icon: pay },
    { label: 'Agents', value: '45', icon: agents },
    { label: 'Branches', value: '40 +', icon: branches },
  ];
  return (
    <div className="position-relative" style={{ height: '500px',backgroundColor: 'var(--bg-primary)' }}>
      {/* Canvas for animation */}
      <canvas
        ref={canvasRef}
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{ zIndex: 1 }}
      />
      
      {/* Background logo */}
      <div className="position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center overflow-hidden"
           style={{ zIndex: 2, opacity: 0.05 }}>
        <img
          src={logo}
          alt="Star Micro Insurance"
          className="img-fluid"
          style={{ maxHeight: '200px', width: 'auto', objectFit: 'contain' }}
        />
      </div>
      
      {/* Content */}
      <div className="position-relative" style={{ zIndex: 3, padding: '2rem' }}>
        

        <div className="row g-4 justify-content-center">
          {milestones.slice(0,3).map((item, index) => (
            <div key={index} className="col-6 col-md-4 col-lg-3">
              <div className="milestone-card h-100 d-flex flex-column justify-content-center align-items-center p-3 text-center"
                   style={{
                     border: '2px solid #E6A600',
                     borderRadius: '12px',
                     backgroundColor: 'transparent',
                     transition: 'transform 0.3s ease',
                     cursor: 'default'
                   }}
                   onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                   onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                {/* Icon Placeholder - Replace with actual SVG later */}
                {/* SVG Icon */}
                <div style={{
                  fontSize: '2.5rem',
                  color: '#007BFF',
                  marginBottom: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <img 
                    src={item.icon} 
                    alt={item.label} 
                    style={{ 
                      width: '40px', 
                      height: '40px',
                      filter: 'invert(24%) sepia(20%) saturate(300%) hue-rotate(190deg)' // Optional: Change color to blue
                    }} 
                  />
                </div>

                <div className="fw-bold display-6 text-brand-primary" style={{ color: 'black' }}>
                  {item.value}
                </div>
                <div className="small mt-1" style={{ color: 'black' }}>
                  {item.label}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="row justify-content-center g-4">
            {/* Second Row: 2 items */}
            {milestones.slice(3).map((item, index) => (
             <div key={index} className="col-6 col-md-4 col-lg-3">
              <div className="milestone-card h-100 d-flex flex-column justify-content-center align-items-center p-3 text-center"
                   style={{
                     border: '2px solid #E6A600',
                     borderRadius: '12px',
                     backgroundColor: 'transparent',
                     transition: 'transform 0.3s ease',
                     cursor: 'default',
                     marginTop: '1rem'
                   }}
                   onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                   onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                {/* Icon Placeholder - Replace with actual SVG later */}
                {/* SVG Icon */}
                <div style={{
                  fontSize: '2.5rem',
                  color: '#007BFF',
                  marginBottom: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <img 
                    src={item.icon} 
                    alt={item.label} 
                    style={{ 
                      width: '40px', 
                      height: '40px',
                      filter: 'invert(24%) sepia(20%) saturate(300%) hue-rotate(190deg)' // Optional: Change color to blue
                    }} 
                  />
                </div>

                <div className="fw-bold display-6 text-brand-primary" style={{ color: 'black' }}>
                  {item.value}
                </div>
                <div className="small mt-1" style={{ color: 'black' }}>
                  {item.label}
                </div>
              </div>
            </div>
            ))}
          </div>
      </div>
    </div>
  );
};

export default MilestonesAnimation;