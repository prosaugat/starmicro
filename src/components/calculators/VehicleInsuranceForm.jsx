// VehicleInsuranceForm.jsx
import React from 'react';
import InputField from '../common/InputField';
import SelectField from '../common/SelectField';
import RadioGroup from '../common/RadioGroup';

const VehicleInsuranceForm = ({ formData, onInputChange, onRadioChange, selectedVehicleType }) => {
    // Updated NCD options to match Excel (0%, 15%, 25%, 35%)
    const noClaimOptions = [
        { value: '0', label: '0 Year (0%)' },
        { value: '15', label: '1 Year (15%)' },
        { value: '25', label: '2 Years (25%)' },
        { value: '35', label: '3+ Years (35%)' },
    ];

    // Updated EOD options to be more descriptive
    const eodOptions = [
        { value: '0', label: 'No Excess (0%)' },
        { value: '500', label: 'Rs. 500 (10%)' },
        { value: '1000', label: 'Rs. 1,000 (15%)' },
        { value: '2000', label: 'Rs. 2,000 (20%)' },
    ];

    const yesNoOptions = [
        { value: true, label: 'Yes' },
        { value: false, label: 'No' },
    ];

    return (
        <div className="row g-3">
            <div className="col-md-6">
                <InputField
                    label="Sum Insured Amount"
                    name="sumInsured"
                    value={formData.sumInsured}
                    onChange={onInputChange}
                    type="number"
                    prefix="Rs."
                    placeholder="Enter Amount"
                    required
                />
                <InputField
                    label="Age of Vehicle"
                    name="ageOfVehicle"
                    value={formData.ageOfVehicle}
                    onChange={onInputChange}
                    type="number"
                    suffix="Yrs."
                    placeholder="0"
                    required
                />
                {selectedVehicleType === 'motorcycle' && (
                    <RadioGroup
                        label="Government Vehicle?"
                        name="isGovernmentVehicle"
                        value={formData.isGovernmentVehicle}
                        onChange={onRadioChange}
                        options={yesNoOptions}
                    />
                )}
                <SelectField
                    label="No Claim Discount"
                    name="noClaimDiscount"
                    value={formData.noClaimDiscount}
                    onChange={onInputChange}
                    options={noClaimOptions}
                />
                <RadioGroup
                    label="Direct Business?"
                    name="directBusiness"
                    value={formData.directBusiness}
                    onChange={onRadioChange}
                    options={yesNoOptions}
                />
            </div>

            <div className="col-md-6">
                {['motorcycle', 'private', 'taxi', 'tempo', 'electric', 'electric_moto'].includes(selectedVehicleType) && (
                    <InputField
                        label="Cubic Capacity"
                        name="cubicCapacity"
                        value={formData.cubicCapacity}
                        onChange={onInputChange}
                        type="number"
                        suffix="CC"
                        placeholder="0"
                        required
                    />
                )}

                {selectedVehicleType === 'tractor' && (
                    <InputField
                        label="Horse Power"
                        name="horsepower"
                        value={formData.horsepower}
                        onChange={onInputChange}
                        type="number"
                        placeholder="0"
                    />
                )}

                <SelectField
                    label="Excess on Own Damage"
                    name="eodAmount"
                    value={formData.eodAmount}
                    onChange={onInputChange}
                    options={eodOptions}
                />

                {/* Fixed terminology and naming */}
                <RadioGroup
                    label="Riot, Strike, Malicious Damage & Terrorism Coverage?"
                    name="terrorismCoverage"
                    value={formData.terrorismCoverage}
                    onChange={onRadioChange}
                    options={yesNoOptions}
                />
            </div>
        </div>
    );
};

export default VehicleInsuranceForm;