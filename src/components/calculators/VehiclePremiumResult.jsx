// src/components/calculators/VehiclePremiumResult.jsx
import React, { useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import PrivateCarBreakdown from './Result/PrivateCarBreakdown';

const VehiclePremiumResult = ({ result }) => {
    const resultRef = useRef();
    const [showDetails, setShowDetails] = useState(false);

    // Get vehicle type and government status from result
    const vehicleType = result.vehicleType || '';
    const isGovernment = result.isGovernment || false;
    const isMotorcycle = vehicleType === 'motorcycle';
    const breakdown = result.breakdown || {};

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

            {/* Detailed Calculation Steps - For all vehicle types */}
            {showDetails && (
                <div className="border table-responsive rounded-3 p-3 mb-4">
                    <div className="d-flex justify-content-between align-items-center mt-4">
                        <h6 className="fw-bold mb-0">Calculation Breakdown</h6>

                    </div>

                    <table className="table table-bordered mb-4">
                        <tbody>
                            {vehicleType === 'private_car' ? (
                                <PrivateCarBreakdown result={result} isGovernment={isGovernment} />
                            ) : (
                                <>
                                    {/* Own Damage Premium Calculation */}
                                    <tr>
                                        <td>Basic Own Damage Premium ({(breakdown.baseRate * 100).toFixed(2)}% of Sum Insured)</td>
                                        <td className="text-end fw-bold">
                                            Rs. {formatCurrency(result.odPremiumBeforeDiscounts)}
                                        </td>
                                    </tr>

                                    {/* Age Loading */}
                                    {breakdown.ageLoading > 0 && (
                                        <tr>
                                            <td className="ps-4">Age Loading ({(breakdown.ageLoading * 100).toFixed(0)}%)</td>
                                            <td className="text-end">
                                                + Rs. {formatCurrency(parseFloat(result.odPremiumBeforeDiscounts) * breakdown.ageLoading)}
                                            </td>
                                        </tr>
                                    )}

                                    {/* Premium after Age Loading */}
                                    {breakdown.ageLoading > 0 && (
                                        <tr>
                                            <td className="ps-4 fw-bold">Premium After Age Loading</td>
                                            <td className="text-end fw-bold">
                                                Rs. {formatCurrency(parseFloat(result.odPremiumBeforeDiscounts) * (1 + breakdown.ageLoading))}
                                            </td>
                                        </tr>
                                    )}

                                    {/* Voluntary Excess Discount */}
                                    {breakdown.voluntaryExcessDiscount > 0 && (
                                        <tr>
                                            <td className="ps-4">Voluntary Excess Discount ({(breakdown.voluntaryExcessDiscount * 100).toFixed(0)}%)</td>
                                            <td className="text-end">
                                                - Rs. {formatCurrency(parseFloat(result.odPremiumBeforeDiscounts) * (1 + (breakdown.ageLoading || 0)) * breakdown.voluntaryExcessDiscount)}
                                            </td>
                                        </tr>
                                    )}

                                    {/* Premium after Voluntary Excess */}
                                    {breakdown.voluntaryExcessDiscount > 0 && (
                                        <tr>
                                            <td className="ps-4 fw-bold">Premium After Voluntary Excess</td>
                                            <td className="text-end fw-bold">
                                                Rs. {formatCurrency(parseFloat(result.odPremiumBeforeDiscounts) * (1 + (breakdown.ageLoading || 0)) * (1 - breakdown.voluntaryExcessDiscount))}
                                            </td>
                                        </tr>
                                    )}

                                    {/* NCD Discount */}
                                    {breakdown.ncdDiscount > 0 && (
                                        <tr>
                                            <td className="ps-4">No Claim Discount ({(breakdown.ncdDiscount * 100).toFixed(0)}%)</td>
                                            <td className="text-end">
                                                - Rs. {formatCurrency(parseFloat(result.odPremiumBeforeDiscounts) * (1 + (breakdown.ageLoading || 0)) * (1 - breakdown.voluntaryExcessDiscount) * breakdown.ncdDiscount)}
                                            </td>
                                        </tr>
                                    )}

                                    {/* Premium After NCD */}
                                    {breakdown.ncdDiscount > 0 && (
                                        <tr>
                                            <td className="ps-4 fw-bold">Premium After NCD</td>
                                            <td className="text-end fw-bold">
                                                Rs. {formatCurrency(parseFloat(result.odPremiumBeforeDiscounts) * (1 + (breakdown.ageLoading || 0)) * (1 - breakdown.voluntaryExcessDiscount) * (1 - breakdown.ncdDiscount))}
                                            </td>
                                        </tr>
                                    )}
                                    {/* private rent discount */}
                                    {breakdown.isPrivateRent && (
                                        <tr>
                                            <td className="ps-4">Private Rent Disocunt</td>
                                            <td className="text-end">
                                                -Rs. {formatCurrency(
                                                    parseFloat(result.odPremiumBeforeDiscounts) *
                                                    (1+(breakdown.ageLoading || 0)) *
                                                    (1 - breakdown.voluntaryExcessDiscount) *
                                                    (1 - breakdown.ncdDiscount) *
                                                    0.25
                                                )}
                                            </td>
                                        </tr>
                                    )}

                                    {/* Direct Business Discount */}
                                    {breakdown.isDirectDiscount && (
                                        <tr>
                                            <td className="ps-4">Direct Business Discount (2.5%)</td>
                                            <td className="text-end">
                                                - Rs. {formatCurrency(parseFloat(result.odPremiumBeforeDiscounts) * (1 + (breakdown.ageLoading || 0)) * (1 - breakdown.voluntaryExcessDiscount) * (1 - breakdown.ncdDiscount) * 0.025)}
                                            </td>
                                        </tr>
                                    )}

                                    {/* Final OD */}
                                    <tr>
                                        <td className="ps-4 fw-bold">Final Own Damage Premium</td>
                                        <td className="text-end fw-bold">
                                            Rs. {formatCurrency(result.odPremium)}
                                        </td>
                                    </tr>
                                   

                                    {/* Third Party Premium */}
                                    <tr>
                                        <td>Third Party Premium</td>
                                        <td className="text-end fw-bold">
                                            Rs. {formatCurrency(result.tpPremiumBeforeNCD)}
                                        </td>
                                    </tr>

                                    {/* NCD Discount on TP */}
                                    {breakdown.ncdDiscount > 0 && (
                                        <tr>
                                            <td className="ps-4">No Claim Discount ({(breakdown.ncdDiscount * 100).toFixed(0)}%)</td>
                                            <td className="text-end">
                                                - Rs. {formatCurrency(parseFloat(result.tpPremiumBeforeNCD) * breakdown.ncdDiscount)}
                                            </td>
                                        </tr>
                                    )}

                                    <tr>
                                        <td className="ps-4 fw-bold">Final Third Party Premium</td>
                                        <td className="text-end fw-bold">
                                            Rs. {formatCurrency(result.tpPremium)}
                                        </td>
                                    </tr>

                                    {/* RSMT Premium */}
                                    {parseFloat(result.rsmtPremium) > 0 && (
                                        <>
                                            <tr>
                                                <td>Riot, Strike & Malicious Damage & Terrorism Coverage (RSMT)</td>
                                                <td className="text-end fw-bold">
                                                    Rs. {formatCurrency(result.rsmtPremium)}
                                                </td>
                                            </tr>

                                            {/* RSMT Breakdown */}
                                            <tr>
                                                <td className="ps-4">RSMT for Vehicle (0.15% of Sum Insured)</td>
                                                <td className="text-end">
                                                    Rs. {formatCurrency(result.rsmtBreakdown?.vehicle || 0)}
                                                </td>
                                            </tr>

                                            {parseFloat(result.rsmtBreakdown?.driver || 0) > 0 && (
                                                <tr>
                                                    <td className="ps-4">RSMT for Driver (0.025% of Rs. 500,000)</td>
                                                    <td className="text-end">
                                                        Rs. {formatCurrency(result.rsmtBreakdown?.driver || 0)}
                                                    </td>
                                                </tr>
                                            )}

                                            {parseFloat(result.rsmtBreakdown?.passenger || 0) > 0 && (
                                                <tr>
                                                    <td className="ps-4">RSMT for Passenger (0.025% of Rs. 500,000)</td>
                                                    <td className="text-end">
                                                        Rs. {formatCurrency(result.rsmtBreakdown?.passenger || 0)}
                                                    </td>
                                                </tr>
                                            )}
                                        </>
                                    )}

                                    {/* Seat Accident Covers */}
                                    {parseFloat(result.seatPremium) > 0 && (
                                        <>
                                            {vehicleType === 'tempo' && result.seatBreakdown ? (
                                                <>
                                                    <tr>
                                                        <td colSpan="2" className="fw-bold">Seat Accident Covers</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="ps-4">Driver</td>
                                                        <td className="text-end">Rs. {formatCurrency(result.seatBreakdown.driver)}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="ps-4">
                                                            Passenger (x{result.seatBreakdown.passengerCount})
                                                        </td>
                                                        <td className="text-end">
                                                            Rs. {formatCurrency(result.seatBreakdown.passenger)}
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td className="ps-4 fw-bold">Total Seat Premium</td>
                                                        <td className="text-end fw-bold">
                                                            Rs. {formatCurrency(result.seatBreakdown.total)}
                                                        </td>
                                                    </tr>
                                                </>
                                            ) : (
                                                <tr>
                                                    <td>Passenger Accident Covers</td>
                                                    <td className="text-end fw-bold">
                                                        Rs. {formatCurrency(result.seatPremium)}
                                                    </td>
                                                </tr>
                                            )}
                                        </>
                                    )}

                                   
                                      {/* Towing Charge */}
                                    {parseFloat(result.towingCharge) > 0 && (
                                        <tr>
                                            <td>Towing Charge</td>
                                            <td className="text-end fw-bold">
                                                Rs. {formatCurrency(result.towingCharge)}
                                            </td>
                                        </tr>
                                    )}


                                    {/* Subtotal */}
                                    <tr>
                                        <td className="fw-bold">Subtotal (Before Tax)</td>
                                        <td className="text-end fw-bold">
                                            Rs. {formatCurrency(result.subtotal)}
                                        </td>
                                    </tr>

                                    {/* Taxes */}
                                    <tr>
                                        <td>13% VAT</td>
                                        <td className="text-end fw-bold">Rs. {formatCurrency(result.vat)}</td>
                                    </tr>
                                    <tr>
                                        <td>Stamp Duty</td>
                                        <td className="text-end fw-bold">Rs. {formatCurrency(result.stampDuty)}</td>
                                    </tr>

                                    {/* Total Premium */}
                                    <tr className="table-warning">
                                        <td className="fw-bold fs-5">Total Premium Payable</td>
                                        <td className="text-end fw-bold fs-5">Rs. {formatCurrency(result.totalPremium)}</td>
                                    </tr>
                                </>
                            )}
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