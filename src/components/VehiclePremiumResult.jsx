// VehiclePremiumResult.jsx
import React, { useRef, useState } from 'react';
import html2canvas from 'html2canvas';

const VehiclePremiumResult = ({ result }) => {
    const resultRef = useRef();
    const [showDetails, setShowDetails] = useState(false);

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

    const breakdown = result.detailedBreakdown;
    const isMotorcycle = breakdown.vehicleType === 'motorcycle';
    const isRsmdst = breakdown.isRsmdst;
    return (
        <div
            ref={resultRef}
            className="bg-white p-4 rounded-3 shadow-sm"
            style={{ color: '#212529' }}
        >
            <div className="d-flex justify-content-between align-items-start mb-3">
                <h5 className="fw-bold mb-0">Premium Calculation Result</h5>
                <span className={`badge bg-${isMotorcycle ? (breakdown.isGovernmentVehicle ? 'info' : 'primary') : 'success'} mb-2`}>
                    {isMotorcycle ? (breakdown.isGovernmentVehicle ? 'Government Motorcycle' : 'Regular Motorcycle') : 'Other Vehicle'}
                </span>

            </div>


            {/* Detailed breakdown for motorcycles only */}
            {isMotorcycle && (
                <div className="border rounded-4 p-4 mb-4 shadow-sm text-center bg-gradient-primary position-relative">
                    <div className="position-absolute top-0 start-0 w-100" style={{ height: '4px', background: 'linear-gradient(90deg, #ffc107, #fd7e14)' }}></div>

                    <h6 className="text-uppercase text-muted fw-semibold mb-2" style={{ fontSize: '0.9rem' }}>
                        Total Premium Payable
                    </h6>

                    <div className="fs-2 fw-bold text-dark mb-3">
                        Rs. {result.totalPremium}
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
            )}

            {/* Detailed Calculation Steps - Only for Motorcycles */}
            {isMotorcycle && showDetails && (
                <div className="border table-responsive rounded-3 p-3 mb-4">
                    <div className="d-flex justify-content-between align-items-center mt-4">
                        <h6 className="fw-bold mb-0">Calculation Breakdown</h6>

                        <div className="d-flex gap-3 action-buttons">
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

                    <table className="table table-bordered mb-4">
                        <tbody>

                            {/* Basic OD */}
                            <tr>
                                <td>Basic Own Damage Premium ({breakdown.baseRate} of Sum Insured)</td>
                                <td className="text-end fw-bold">
                                    Rs. {parseFloat(breakdown.basePremium).toFixed(2)}
                                </td>
                            </tr>

                            {/* Age Loading */}
                            <tr>
                                <td className="ps-4">Age Loading ({breakdown.ageLoadingPercent})</td>
                                <td className="text-end">+ Rs. {parseFloat(breakdown.ageLoading).toFixed(2)}</td>
                            </tr>
                            <tr>
                                <td className="ps-4 fw-bold">Premium After Age Loading</td>
                                <td className="text-end fw-bold">
                                    Rs. {parseFloat(breakdown.afterAgeLoading).toFixed(2)}
                                </td>
                            </tr>

                            {/* EOD */}
                            <tr>
                                <td className="ps-4">Voluntary Excess Deduction ({breakdown.eodPercentage})</td>
                                <td className="text-end">- Rs. {parseFloat(breakdown.eodDeduction).toFixed(2)}</td>
                            </tr>
                            <tr>
                                <td className="ps-4 fw-bold">Premium After EOD Deduction</td>
                                <td className="text-end fw-bold">
                                    Rs. {parseFloat(breakdown.afterEod).toFixed(2)}
                                </td>
                            </tr>

                            {/* NCD */}
                            <tr>
                                <td className="ps-4">No Claim Discount ({breakdown.ncdPercentage})</td>
                                <td className="text-end">- Rs. {parseFloat(breakdown.ncdDeduction).toFixed(2)}</td>
                            </tr>
                            <tr>
                                <td className="ps-4 fw-bold">Premium After NCD</td>
                                <td className="text-end fw-bold">
                                    Rs. {parseFloat(breakdown.afterNcd).toFixed(2)}
                                </td>
                            </tr>

                            {/* Direct business discount */}
                            {breakdown.directDiscount && (
                                <>
                                    <tr>
                                        <td className="ps-4">Direct Business Discount (2.5%)</td>
                                        <td className="text-end">
                                            - Rs. {parseFloat(breakdown.directDiscount).toFixed(2)}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="ps-4 fw-bold">Final Own Damage Premium</td>
                                        <td className="text-end fw-bold">
                                            Rs. {parseFloat(breakdown.finalNormalPremium).toFixed(2)}
                                        </td>
                                    </tr>
                                </>
                            )}

                            {/* Third Party */}
                            <tr>
                                <td>Third Party Premium</td>
                                <td className="text-end fw-bold">
                                    Rs. {parseFloat(breakdown.tpBase).toFixed(2)}
                                </td>
                            </tr>
                            <tr>
                                <td className="ps-4">
                                    No Claim Discount ({breakdown.ncdPercentage})
                                </td>
                                <td className="text-end">
                                    - Rs. {parseFloat(breakdown.tpBase * (breakdown.ncd / 100)).toFixed(2)}
                                </td>
                            </tr>
                            <tr>
                                <td className="ps-4 fw-bold">Final Third Party Premium</td>
                                <td className="text-end fw-bold">
                                    Rs. {parseFloat(breakdown.tpAfterNcd).toFixed(2)}
                                </td>
                            </tr>

                            {/* RSDT */}
                            <tr>
                                <td className="ps-4 small">Vehicles (0.15% of Sum Insured)</td>
                                <td className="text-end small">
                                    Rs. {isRsmdst ? breakdown.rsmdstBreakdown.vehicle : 0}
                                </td>
                            </tr>

                            <tr>
                                <td className="ps-4 small">Driver (0.025% of Rs. 500,000)</td>
                                <td className="text-end small">
                                    Rs. {isRsmdst ? breakdown.rsmdstBreakdown.driver : 0}
                                </td>
                            </tr>

                            <tr>
                                <td className="ps-4 small">Passenger (0.025% of Rs. 500,000)</td>
                                <td className="text-end small">
                                    Rs. {isRsmdst ? breakdown.rsmdstBreakdown.passenger : 0}
                                </td>
                            </tr>

                            <tr>
                                <td>RSD, MD & Terrorism Coverage</td>
                                <td className="text-end fw-bold">
                                    Rs. {isRsmdst ? parseFloat(result.rsmdst).toFixed(2) : "0.00"}
                                </td>
                            </tr>

                            <tr>
                                <td></td>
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
                            <tr >
                                <td className="fw-bold fs-5">Total Premium Payable</td>
                                <td className="text-end fw-bold fs-5">Rs. {result.totalPremium}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            )}

            {/* Premium Summary Table */}
            {/* <div className="table-responsive">
                <table className="table table-bordered mb-4">
                    <tbody>
                        <tr>
                            <td>Own Damage Premium</td>
                            <td className="text-end fw-bold">Rs. {result.normalPremium}</td>
                        </tr>
                        <tr>
                            <td>Third Party Premium</td>
                            <td className="text-end fw-bold">Rs. {result.tpPremium}</td>
                        </tr>
                        {isMotorcycle && (
                            <tr>
                                <td>RSD, MD & Terrorism Coverage</td>
                                <td className="text-end fw-bold">Rs. {result.rsmdst}</td>
                            </tr>
                        )}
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
                            <td className="fw-bold fs-5">Total Premium Payable</td>
                            <td className="text-end fw-bold fs-5">Rs. {result.totalPremium}</td>
                        </tr>
                    </tbody>
                </table>
            </div> */}

            {/* Action Buttons */}

        </div>
    );
};

export default VehiclePremiumResult;