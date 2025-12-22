import React from 'react'

const QuoteButton = () => {
  return (
     <div>
       <section className="assurance-section py-5 py-md-6" style={{ backgroundColor: 'white', textAlign: 'center' }}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-md-8">
              <p className="fs-4 fw-medium mb-4 text-dark" style={{ lineHeight: 1.5 }}>
                We stand by you and your family when you need it the most.
              </p>
              <a
                href="/contact"
                className="btn px-5 py-3 fw-bold"
                style={{
                  backgroundColor: '#e6a600',
                  color: '#000',
                  borderRadius: '50px',
                  fontSize: '1.1rem'
                }}
              >
                Get a Quote ➔
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default QuoteButton
