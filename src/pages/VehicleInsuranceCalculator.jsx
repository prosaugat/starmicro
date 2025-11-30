// src/utils/VehicleInsuranceCalculator.jsx
import React, { useState } from 'react';
import HeroSection from '../components/HeroSection.jsx';
import VehicleTypeSelector from '../components/common/VehicleTypeSelector.jsx';
import VehicleInsuranceForm from '../components/VehicleInsuranceForm.jsx';
import VehiclePremiumResult from '../components/VehiclePremiumResult.jsx';
import { calculatePremium } from "../utils/premiumCalculator.js";

const initialFormData = {
    cubicCapacity: '',
    ageOfVehicle: '',
    sumInsured: '',
    eodAmount: '0', // Default to no excess
    noClaimDiscount: '0',
    directBusiness: false,
    terrorismCoverage: false, // Fixed naming (was "towing")
    unnamedPassenger: '',
    unnamedDriver: '1',
    goodsCarryingCapacity: '',
    ownGoodsCarrying: false,
    passengerCarryingCapacity: '',
    ownPassengerCarrying: false,
    horsepower: '',
    trailerSumInsured: '',
    unnamedHelper: '',
    unnamedConductor: '',
    sumInsuredPassenger: '500000',
    sumInsuredDriver: '500000',
    sumInsuredHelper: '500000',
    sumInsuredConductor: '500000',
    isGovernmentVehicle: false,
};

const VehicleInsuranceCalculator = () => {
    const [selectedVehicleType, setSelectedVehicleType] = useState('');
    const [formData, setFormData] = useState(initialFormData);
    const [calculatedResult, setCalculatedResult] = useState(null);

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleRadioChange = (name, value) => {
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleCalculate = () => {
        if (!selectedVehicleType) return;
        if (!formData.sumInsured) {
            alert("Please enter Sum Insured amount");
            return;
        }
        
        // Additional validation for motorcycles
        if (selectedVehicleType === 'motorcycle') {
            if (!formData.cubicCapacity) {
                alert("Please enter Cubic Capacity");
                return;
            }
            if (parseInt(formData.cubicCapacity) <= 0) {
                alert("Cubic Capacity must be greater than 0");
                return;
            }
        }

        // Validate age
        if (!formData.ageOfVehicle || parseInt(formData.ageOfVehicle) < 0) {
            alert("Please enter a valid vehicle age");
            return;
        }

        const result = calculatePremium(formData, selectedVehicleType);
        setCalculatedResult(result);
    };

    const handleVehicleSelect = (type) => {
        setSelectedVehicleType(type);
        setCalculatedResult(null);
        setFormData(initialFormData);
    };

    return (
        <>
            <HeroSection
                title="Calculate Your Vehicle Insurance in Minutes"
                subtitle="Get an instant, accurate estimate for your comprehensive vehicle insurance premium. Just select your vehicle type and fill in a few details."
            />
            <div className="container-fluid" style={{ backgroundColor: '#f8f9fa', paddingBottom: '40px' }}>
                <div className="row">
                    <div className="col-lg-3 mb-4 mb-lg-0">
                        <VehicleTypeSelector 
                            selected={selectedVehicleType} 
                            onSelect={handleVehicleSelect}
                        />
                    </div>
                    <div className="col-lg-9">
                        {selectedVehicleType ? (
                            <div className="bg-white p-4 rounded-3 shadow-sm mb-4">
                                <h4 className="fw-bold mb-4">
                                    {selectedVehicleType
                                        .split('_')
                                        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                                        .join(' ')}
                                </h4>
                                <VehicleInsuranceForm
                                    formData={formData}
                                    onInputChange={handleInputChange}
                                    onRadioChange={handleRadioChange}
                                    selectedVehicleType={selectedVehicleType}
                                />
                                <div className="d-grid mt-4">
                                    <button 
                                        className="btn btn-warning text-white fw-bold py-2"
                                        onClick={handleCalculate}
                                    >
                                        Calculate Premium
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="text-center py-5 text-muted bg-white rounded-3 shadow-sm">
                                <i className="bi bi-vehicle-front fs-1 mb-3 d-block opacity-50"></i>
                                <p>Select a vehicle type from the left to get started</p>
                            </div>
                        )}

                        {calculatedResult && <VehiclePremiumResult result={calculatedResult} />}
                    </div>
                </div>
            </div>
        </>
    );
};

export default VehicleInsuranceCalculator;