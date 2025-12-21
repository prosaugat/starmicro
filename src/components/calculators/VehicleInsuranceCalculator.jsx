// src/components/calculators/VehicleInsuranceCalculator.jsx
import React, { useState } from 'react';
import HeroSection from '../heros/HeroSection';
import VehicleTypeSelector from '../common/VehicleTypeSelector';
import VehicleInsuranceForm from './VehicleInsuranceForm';
import VehiclePremiumResult from './VehiclePremiumResult';
import { PremiumCalculatorService } from '../../services/PremiumCalculatorService';
import { VehicleType } from '../models/VehicleType';

const initialFormData = {
  sumInsured: '',
  ageOfVehicle: '',
  cubicCapacity: '',
  horsepower: '',
  totalSeats: '',
  helperCount: '0',
  conductorCount: '0',
  voluntaryExcess: '0',
  ncdYears: '0',
  isDirectDiscount: false,
  isTowingRequired: false,
  rsmtCoverage: false,
  rsmtCoverageType: 'vehicle',
  isEcoFriendly: false,
  isPrivateRent: false,
  isOwnGoodsCarrying: false,
  goodsCarryingCapacity: '',
  passengerCarryingCapacity: '',
  isGovernmentVehicle: false // This will be handled in the form now
};

const VehicleInsuranceCalculator = () => {
  const [selectedVehicleType, setSelectedVehicleType] = useState('');
  const [formData, setFormData] = useState(initialFormData);
  const [calculatedResult, setCalculatedResult] = useState(null);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleCalculate = () => {
  if (!selectedVehicleType) {
    alert('Please select a vehicle type first');
    return;
  }

  if (!formData.sumInsured || parseFloat(formData.sumInsured) <= 0) {
    alert('Please enter a valid Sum Insured amount');
    return;
  }

  // Vehicle-specific validations
  if (['motorcycle', 'electric_motorcycle'].includes(selectedVehicleType) && !formData.cubicCapacity) {
    alert('Please enter Cubic Capacity for motorcycles');
    return;
  }

  if (selectedVehicleType === 'tractor' && !formData.horsepower) {
    alert('Please enter Horse Power for tractors');
    return;
  }

  try {
    const calculatorService = new PremiumCalculatorService();
    
    // Calculate passenger count for RSMT based on coverage type and vehicle type
    let rsmtPassengerCount = 0;
    const totalSeats = parseInt(formData.totalSeats) || 5;
    
    // Only calculate passenger count if RSMT covers passengers AND vehicle has seats
    if (formData.rsmtCoverageType === 'full') {
      if (['passenger_bus', 'tempo', 'private_car', 'taxi'].includes(selectedVehicleType)) {
        rsmtPassengerCount = Math.max(0, totalSeats - 1);
      } else if (formData.passengerCount) {
        // For other vehicles that might have passenger field
        rsmtPassengerCount = parseInt(formData.passengerCount) || 0;
      }
    }

    const params = {
      ...formData,
      sumInsured: parseFloat(formData.sumInsured),
      ageOfVehicle: parseInt(formData.ageOfVehicle) || 0,
      cubicCapacity: parseInt(formData.cubicCapacity) || 0,
      horsepower: parseInt(formData.horsepower) || 0,
      totalSeats: totalSeats,
      helperCount: parseInt(formData.helperCount) || 0,
      conductorCount: parseInt(formData.conductorCount) || 0,
      goodsCarryingCapacity: parseInt(formData.goodsCarryingCapacity) || 0,
      passengerCarryingCapacity: parseInt(formData.passengerCarryingCapacity) || 0,
      ncdYears: formData.ncdYears || '0',
      voluntaryExcess: formData.voluntaryExcess || '0',
      isGovernmentVehicle: formData.isGovernmentVehicle || false,
      rsmtCoverage: formData.rsmtCoverage || false,
      rsmtCoverageType: formData.rsmtCoverageType || 'vehicle',
      // Use the calculated RSMT passenger count
      passengerCount: rsmtPassengerCount,
      // Keep original passengerCount for seat premium calculation
      originalPassengerCount: parseInt(formData.passengerCount) || 0,
    };

    const result = calculatorService.calculate(
      selectedVehicleType,
      formData.isGovernmentVehicle,
      params
    );

    setCalculatedResult({
      ...result,
      vehicleType: selectedVehicleType,
      isGovernment: formData.isGovernmentVehicle,
      rsmtCoverageSelected: formData.rsmtCoverage,
      formData: params
    });
  } catch (error) {
    console.error('Calculation error:', error);
    alert(`Error calculating premium: ${error.message}`);
  }
};

  const handleVehicleSelect = (type) => {
    setSelectedVehicleType(type);
    setCalculatedResult(null);
    setFormData(prev => ({
      ...initialFormData,
      isGovernmentVehicle: prev.isGovernmentVehicle
    }));
  };

   const handleGovernmentToggle = (e) => {
   const isGovernment = e.target.checked;
   setFormData(prev => ({
     ...prev,
     isGovernmentVehicle: isGovernment,
     // Reset private-specific discounts when switching to government
     isDirectDiscount: isGovernment ? false : prev.isDirectDiscount,
     isPrivateRent: isGovernment ? false : prev.isPrivateRent,
     isOwnGoodsCarrying: isGovernment ? false : prev.isOwnGoodsCarrying
   }));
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
                    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
                    .join(' ')}
                </h4>
                <VehicleInsuranceForm
                  formData={formData}
                  onInputChange={handleInputChange}
                  selectedVehicleType={selectedVehicleType}
                  onGovernmentToggle={handleGovernmentToggle}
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