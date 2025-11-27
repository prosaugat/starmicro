// HeroSection.jsx
import React from 'react';

const HeroSection = ({title,describe}) => {
    return (
        <div className="text-white py-5 mb-4" style={{background:'#e6a600'}}>
            <div className="container text-center" style={{ marginTop: '90px' }}>
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <i className="bi bi-shield-check fs-1 mb-3 d-block opacity-75"></i>
                        <h1 className="display-5 fw-bold mb-3">{title}</h1>
                        <p className="lead opacity-90">
                           {describe}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HeroSection;