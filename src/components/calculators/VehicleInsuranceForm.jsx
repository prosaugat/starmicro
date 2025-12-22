// src/components/calculators/VehicleInsuranceForm.jsx
import React from 'react';
import InputField from '../common/InputField';
import SelectField from '../common/SelectField';
import DiscountOptions from './DiscountOptions';

// Vehicle types where government rate is available
const GOVERNMENT_AVAILABLE_TYPES = [
    'motorcycle',
    'private_car',
    'tempo',
    'passenger_bus',
    'tractor',
    'goods_truck'
];

const VehicleInsuranceForm = ({ formData, onGovernmentToggle, onInputChange, selectedVehicleType }) => {
    const renderVehicleSpecificFields = () => {
        switch (selectedVehicleType) {
            case 'motorcycle':
            case 'private_car':
            case 'taxi':
            case 'tempo':
                return (
                    <div className="col-md-6">
                        <InputField
                            label="Cubic Capacity"
                            name="cubicCapacity"
                            value={formData.cubicCapacity || ''}
                            onChange={onInputChange}
                            type="number"
                            suffix="CC"
                            placeholder="150"
                            required
                        />
                    </div>
                );

            case 'tractor':
                return (
                    <div className="col-md-6">
                        <InputField
                            label="Horse Power"
                            name="horsepower"
                            value={formData.horsepower}
                            onChange={onInputChange}
                            type="number"
                            placeholder="25"
                            required
                        />
                    </div>
                );

            case 'goods_truck':
                return (
                    <div className="col-md-6">
                        <InputField
                            label="Goods Carrying Capacity"
                            name="goodsCarryingCapacity"
                            value={formData.goodsCarryingCapacity}
                            onChange={onInputChange}
                            type="number"
                            suffix="Tons"
                            placeholder="5"
                            required
                        />
                    </div>
                );

            case 'electric_motorcycle':
                return (
                    <div className="col-md-6">
                        <InputField
                            label="Wattage"
                            name="wattage"
                            value={formData.wattage || ''}
                            onChange={onInputChange}
                            type="number"
                            suffix="W"
                            placeholder="800"
                            required
                        />
                    </div>
                );
            case 'electric_car':
                return (
                    <div className="col-md-6">
                        <InputField
                            label="Kilowatt (KW)"
                            name="kilowatt"
                            value={formData.kilowatt || ''}
                            onChange={onInputChange}
                            type="number"
                            suffix="KW"
                            placeholder="15"
                            required
                        />
                    </div>
                );

            default:
                return null;
        }
    };

    const renderPassengerFields = () => {
        if (!['goods_truck'].includes(selectedVehicleType)) {
            return null;
        }

        return (
            <div className="row g-3 mb-4">
                <h6 className="fw-bold mb-3">Passenger Accident Covers</h6>
                <div className="col-md-3">
                    <InputField
                        label="Driver"
                        name="driverCount"
                        value={formData.driverCount}
                        onChange={onInputChange}
                        type="number"
                        placeholder="1"
                        min="0"
                    />
                </div>
                <div className="col-md-3">
                    <InputField
                        label="Passengers"
                        name="passengerCount"
                        value={formData.passengerCount}
                        onChange={onInputChange}
                        type="number"
                        placeholder="0"
                        min="0"
                    />
                </div>
                {['passenger_bus', 'goods_truck'].includes(selectedVehicleType) && (
                    <>
                        <div className="col-md-3">
                            <InputField
                                label="Helpers"
                                name="helperCount"
                                value={formData.helperCount}
                                onChange={onInputChange}
                                type="number"
                                placeholder="0"
                                min="0"
                            />
                        </div>
                        <div className="col-md-3">
                            <InputField
                                label="Conductors"
                                name="conductorCount"
                                value={formData.conductorCount}
                                onChange={onInputChange}
                                type="number"
                                placeholder="0"
                                min="0"
                            />
                        </div>
                    </>
                )}
            </div>
        );
    };
    const renderSeatField = () => {
        const seatVehicles = ['private_car', 'tempo', 'passenger_bus', 'taxi', 'electric_car'];
        if (seatVehicles.includes(selectedVehicleType)) {
            return (
                <div className="col-md-6">
                    <InputField
                        label="Total Seats (including driver)"
                        name="totalSeats"
                        value={formData.totalSeats} // Ensure it always has a string value
                        onChange={onInputChange}
                        type="number"
                        min="1"
                        required
                    />
                </div>
            );
        }
        return null;
    };
    return (
        <div>
            <div className="row g-3 mb-4">
                <div className="col-md-6">
                    <InputField
                        label="Sum Insured Amount"
                        name="sumInsured"
                        value={formData.sumInsured}
                        onChange={onInputChange}
                        type="number"
                        prefix="Rs."
                        placeholder="500000"
                        required
                    />
                </div>
                <div className="col-md-6">
                    <InputField
                        label="Age of Vehicle"
                        name="ageOfVehicle"
                        value={formData.ageOfVehicle}
                        onChange={onInputChange}
                        type="number"
                        suffix="Years"
                        placeholder="3"
                        required
                    />
                </div>

                {renderVehicleSpecificFields()}
                {renderSeatField()} {/* Add this line */}
            </div>

            {/* Government Vehicle Toggle - Only show for applicable vehicle types */}
            {GOVERNMENT_AVAILABLE_TYPES.includes(selectedVehicleType) && (
                <div className="row mb-4">
                    <div className="col-12">
                        <div className="form-check p-3 bg-light rounded-2 border">
                            <input
                                type="checkbox"
                                className="form-check-input"
                                id="isGovernmentVehicle"
                                name="isGovernmentVehicle"
                                checked={formData.isGovernmentVehicle || false}
                                onChange={onGovernmentToggle}
                            />
                            <label className="form-check-label fw-medium" htmlFor="isGovernmentVehicle">
                                Government Vehicle
                                <small className="d-block text-muted mt-1">
                                    Qualifying government vehicles receive special rates and benefits
                                </small>
                            </label>
                        </div>
                    </div>
                </div>
            )}

            <div className="row mb-4">
                <div className="col-12">
                    <div className="form-check p-3 bg-light rounded-2 border">
                        <input
                            type="checkbox"
                            className="form-check-input"
                            id="rsmtCoverageCheckbox"
                            name="rsmtCoverage"
                            checked={formData.rsmtCoverage || false}
                            onChange={onInputChange}
                        />
                        <label
                            className="form-check-label fw-medium"
                            htmlFor="rsmtCoverageCheckbox"
                        >
                            Riot, Strike, Malicious Damage & Terrorism Coverage (RSMT)
                            <small className="d-block text-muted mt-1">
                                Protects against losses due to riots, strikes, malicious acts, and terrorism
                            </small>
                        </label>
                    </div>
                </div>
            </div>

            {/* RSMT Coverage Type Selector - Only show when enabled */}
            {formData.rsmtCoverage && (
                <div className="row mb-3">
                    <div className="col-md-6">
                        <label className="form-label">RSMT Coverage Type</label>
                        <select
                            className="form-select"
                            name="rsmtCoverageType"
                            value={formData.rsmtCoverageType || 'vehicle'}
                            onChange={onInputChange}
                        >
                            <option value="vehicle">Vehicle Only</option>
                            <option value="vehicle_driver">Vehicle + Driver</option>
                            <option value="full">Vehicle + Driver + Passenger(s)</option>
                        </select>
                    </div>

                    {/* Passenger count input for "full" coverage */}
                    {formData.rsmtCoverageType === 'full' && (
                        <div className="col-md-6">
                            <InputField
                                label="Number of Passengers"
                                name="passengerCount"
                                value={
                                    formData.totalSeats && Number(formData.totalSeats) > 0
                                        ? Number(formData.totalSeats) - 1
                                        : 0
                                }
                                type="number"
                                readOnly
                            />
                        </div>
                    )}

                </div>
            )}

            {renderPassengerFields()}

            <DiscountOptions
                vehicleType={selectedVehicleType}
                formData={formData}
                onChange={onInputChange}
            />
        </div>
    );
};

export default VehicleInsuranceForm;