//discountOptions.jsx
import React from 'react';
import { NCD_OPTIONS, VOLUNTARY_EXCESS_OPTIONS } from '../../config/discountConfig';



export const DiscountOptions = ({ vehicleType, formData, onChange }) => {
  // Convert sumInsured to number for comparison
  const sumInsured = parseFloat(formData.sumInsured) || 0;

  // Get NCD options based on vehicle type
  const ncdOptions = NCD_OPTIONS[vehicleType] || NCD_OPTIONS.motorcycle;

  // Get Voluntary Excess options based on vehicle type
  const voluntaryExcessOptions = VOLUNTARY_EXCESS_OPTIONS[vehicleType] || VOLUNTARY_EXCESS_OPTIONS.motorcycle;
  const availableExcessOptions = voluntaryExcessOptions;


  // Show eco-friendly for electric vehicles by default
  const showEcoFriendly = vehicleType === 'electric_motorcycle' || vehicleType === 'electric_car';
  const showTowingCharge = !(
    vehicleType === 'electric_motorcycle' ||
    vehicleType === 'motorcycle'
  );

  // Private rent discount available for specific vehicle types (non-government)
  const showPrivateRent = ['tempo', 'tractor', 'passenger_bus'].includes(vehicleType) && !formData.isGovernmentVehicle;

  // Own goods carrying discount for trucks and buses (non-government)
  const showOwnGoodsCarrying = ['goods_truck'].includes(vehicleType) && !formData.isGovernmentVehicle;

  // Direct discount is not available for government vehicles
  const showDirectDiscount = !formData.isGovernmentVehicle;

  return (
    <div className="row g-3">
      <div className="col-md-6">
        {/* No Claim Discount */}
        <div className="mb-3">
          <label htmlFor="ncdYears" className="form-label">
            No Claim Discount (NCD)
          </label>
          <select
            id="ncdYears"
            name="ncdYears"
            value={formData.ncdYears}
            onChange={onChange}
            className="form-select"
          >
            {ncdOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Voluntary Excess */}
        <div className="mb-3">
          <label htmlFor="voluntaryExcess" className="form-label">
            Voluntary Excess
          </label>
          <select
            id="voluntaryExcess"
            name="voluntaryExcess"
            value={formData.voluntaryExcess}
            onChange={onChange}
            className="form-select"
          >
            {availableExcessOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="col-md-6">
        {/* Checkbox Options */}
        <div className="mb-3">
          {showDirectDiscount && (
            <div className="form-check mb-2">
              <input
                type="checkbox"
                id="isDirectDiscount"
                name="isDirectDiscount"
                className="form-check-input"
                checked={formData.isDirectDiscount || false}
                onChange={onChange}
              />
              <label className="form-check-label" htmlFor="isDirectDiscount">
                Direct Discount (2.5%)
              </label>
            </div>
          )}
          {showTowingCharge && (
            <div className="form-check mb-2">
              <input
                type="checkbox"
                id="isTowingRequired"
                name="isTowingRequired"
                className="form-check-input"
                checked={formData.isTowingRequired || false}
                onChange={onChange}
              />
              <label className="form-check-label" htmlFor="isTowingRequired">
                Towing Charge
              </label>
            </div>
          )}


          {showEcoFriendly && (
            <div className="form-check mb-2">
              <input
                type="checkbox"
                id="isEcoFriendly"
                name="isEcoFriendly"
                className="form-check-input"
                checked={formData.isEcoFriendly || true}
                onChange={onChange}
              />
              <label className="form-check-label" htmlFor="isEcoFriendly">
                Eco-Friendly Vehicle (25%)
              </label>
            </div>
          )}

          {showPrivateRent && (
            <div className="form-check mb-2">
              <input
                type="checkbox"
                id="isPrivateRent"
                name="isPrivateRent"
                className="form-check-input"
                checked={formData.isPrivateRent || false}
                onChange={onChange}
              />
              <label className="form-check-label" htmlFor="isPrivateRent">
                Private Rent (25%)
              </label>
            </div>
          )}

          {showOwnGoodsCarrying && (
            <div className="form-check mb-2">
              <input
                type="checkbox"
                id="isOwnGoodsCarrying"
                name="isOwnGoodsCarrying"
                className="form-check-input"
                checked={formData.isOwnGoodsCarrying || false}
                onChange={onChange}
              />
              <label className="form-check-label" htmlFor="isOwnGoodsCarrying">
                Used for Own Goods Carrying (25%)
              </label>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DiscountOptions;