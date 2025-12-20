import React, { useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import { BreakdownComponentRegistry, GenericBreakdown, } from './Result/GenericBreakdown';
import { VehicleType } from '../models/VehicleType';

const VehiclePremiumResult = ({ result }) => {
    const resultRef = useRef();
    const [showDetails, setShowDetails] = useState(false);

    // Get vehicle type and government status from result
    const vehicleType = result.vehicleType || '';
    const isGovernment = result.isGovernment || false;
    const isMotorcycle = vehicleType === VehicleType.motorcycle;

    // Get the appropriate breakdown component with fallback
    const BreakdownComponent = BreakdownComponentRegistry[vehicleType] || GenericBreakdown;

    // Rest of component remains mostly the same, but replace the conditional rendering with:
    <BreakdownComponent result={result} isGovernment={isGovernment} />
    const handlePrint = () => {
        window.print();
    };

    const handleDownloadJPEG = () => {
        const element = resultRef.current;
        if (!element) return;

        // Find the button container and hide it
        const buttonContainer = element.querySelector('.action-buttons');
        if (buttonContainer) {
            buttonContainer.style.display = 'none';
        }

        // Temporarily add white background for JPEG
        const originalBg = element.style.backgroundColor;
        element.style.backgroundColor = '#ffffff';

        html2canvas(element, {
            useCORS: true,
            backgroundColor: '#ffffff',
            scale: 2,
        }).then((canvas) => {
            // Restore button visibility and background
            if (buttonContainer) {
                buttonContainer.style.display = 'flex';
            }
            element.style.backgroundColor = originalBg;

            // Convert canvas to JPEG blob
            canvas.toBlob((blob) => {
                const link = document.createElement('a');
                link.href = URL.createObjectURL(blob);
                link.download = 'vehicle-insurance-premium.jpg';
                link.click();
                URL.revokeObjectURL(link.href);
            }, 'image/jpeg', 0.9);
        });
    };

    // Helper function to format currency
    const formatCurrency = (value) => {
        if (value === null || value === undefined || value === '') return '0.00';
        return parseFloat(value).toFixed(2);
    };

    return (
        <div
            ref={resultRef}
            className="bg-white p-4 rounded-3 shadow-sm"
            style={{ color: '#212529' }}
        >
            <div className="d-flex justify-content-between align-items-start mb-3">
                <h5 className="fw-bold mb-0">Premium Calculation Result</h5>
                <span className={`badge bg-${isGovernment ? 'info' : (isMotorcycle ? 'primary' : 'success')} mb-2`}>
                    {isGovernment ? 'Government Vehicle' :
                        isMotorcycle ? 'Regular Motorcycle' :
                            vehicleType.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                </span>
            </div>

            {/* Total Premium Display */}
            <div className="border rounded-4 p-4 mb-4 shadow-sm text-center position-relative">
                <div className="position-absolute top-0 start-0 w-100" style={{ height: '4px', background: 'linear-gradient(90deg, #ffc107, #fd7e14)' }}></div>
                <h6 className="text-uppercase text-muted fw-semibold mb-2" style={{ fontSize: '0.9rem' }}>
                    Total Premium Payable
                </h6>
                <div className="fs-2 fw-bold text-dark mb-3">
                    Rs. {formatCurrency(result.totalPremium)}
                </div>
                <div className="d-flex justify-content-center">
                    <button
                        className="btn btn-sm rounded-pill px-4 py-2 fw-medium"
                        style={{
                            backgroundColor: '#f8f9fa',
                            color: '#fd7e14',
                            border: '1px solid #eee',
                            boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
                            transition: 'all 0.2s'
                        }}
                        onMouseEnter={(e) => e.target.style.backgroundColor = '#e9ecef'}
                        onMouseLeave={(e) => e.target.style.backgroundColor = '#f8f9fa'}
                        onClick={() => setShowDetails(!showDetails)}
                    >
                        {showDetails ? (
                            <>
                                <i className="bi bi-chevron-up me-1"></i> Hide Details
                            </>
                        ) : (
                            <>
                                <i className="bi bi-calculator me-1"></i> Show Calculation
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Detailed Calculation Steps - Dynamically loaded based on vehicle type */}
            {showDetails && (
                <div className="border table-responsive rounded-3 p-3 mb-4">
                    <div className="d-flex justify-content-between align-items-center mt-4">
                        <h6 className="fw-bold mb-0">Calculation Breakdown</h6>
                    </div>
                    <table className="table table-bordered mb-4">
                        <tbody>
                            <BreakdownComponent result={result} isGovernment={isGovernment} />
                        </tbody>
                    </table>
                </div>
            )}

            {/* Action Buttons - Always visible at bottom */}
            <div className="d-flex justify-content-end gap-2 mt-4 action-buttons">
                <button
                    className="btn btn-outline-secondary d-flex align-items-center"
                    onClick={handlePrint}
                >
                    <i className="bi bi-printer me-2"></i>
                    Print
                </button>
                <button
                    className="btn btn-primary d-flex align-items-center"
                    onClick={handleDownloadJPEG}
                >
                    <i className="bi bi-download me-2"></i>
                    Download Quote
                </button>
            </div>
        </div>
    );
};

export default VehiclePremiumResult;