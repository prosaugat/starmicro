// VehiclePremiumResult.jsx
import React, { useRef } from 'react';
import html2canvas from 'html2canvas';

const VehiclePremiumResult = ({ result }) => {
    const resultRef = useRef();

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

    return (
        <div 
            ref={resultRef} 
            className="bg-white p-4 rounded-3 shadow-sm"
            style={{ color: '#212529' }}
        >
            {/* Printable/Downloadable Content */}
            <div className="d-flex justify-content-between align-items-start mb-3">
                <h5 className="fw-bold mb-0">Premium Calculation Result</h5>
                 {/* Action Buttons - Hidden during capture */}
            <div className="d-flex justify-content-center gap-3 mt-4 action-buttons"> {/* 👈 Add class "action-buttons" */}
                <button 
                    className="btn btn-outline-secondary d-flex align-items-center"
                    onClick={handlePrint}
                >
                    <i className="bi bi-printer me-2"></i>
                    Print
                </button>
                <button 
                    className="btn btn-outline-primary d-flex align-items-center"
                    onClick={handleDownloadJPEG}
                >
                    <i className="bi bi-download me-2"></i>
                    Download
                </button>
            </div>
            </div>

            <div className="table-responsive">
                <table className="table table-bordered mb-4">
                    <tbody>
                        <tr>
                            <td>Normal Premium</td>
                            <td className="text-end fw-bold">Rs. {result.normalPremium}</td>
                        </tr>
                        <tr>
                            <td>Third Party Premium</td>
                            <td className="text-end fw-bold">Rs. {result.tpPremium}</td>
                        </tr>
                        <tr>
                            <td>RSMDST Coverage</td>
                            <td className="text-end fw-bold">Rs. {result.rsmdst}</td>
                        </tr>
                        <tr>
                            <td>Accident Covers</td>
                            <td className="text-end fw-bold">Rs. {result.accidentCovers}</td>
                        </tr>
                        <tr>
                            <td>Subtotal</td>
                            <td className="text-end fw-bold">Rs. {result.totalBeforeTax}</td>
                        </tr>
                        <tr>
                            <td>13% VAT</td>
                            <td className="text-end fw-bold">Rs. {result.vat}</td>
                        </tr>
                        <tr>
                            <td>Stamp Duty</td>
                            <td className="text-end fw-bold">Rs. {result.stampDuty}</td>
                        </tr>
                        <tr className="table-warning">
                            <td className="fw-bold fs-5">Total Premium</td>
                            <td className="text-end fw-bold fs-5">Rs. {result.totalPremium}</td>
                        </tr>
                    </tbody>
                </table>
            </div>

           
        </div>
    );
};

export default VehiclePremiumResult;