// src/components/calculators/Result/PassengerBusBreakdown.jsx
import React from 'react';

const PassengerBusBreakdown = ({ result, isGovernment }) => {
  const {
    odPremium,
    odPremiumBeforeDiscounts,
    tpPremiumBeforeNCD,
    tpPremium,
    rsmtPremium,
    rsmtBreakdown,
    towingCharge,
    seatPremium,
    seatBreakdown,
    subtotal,
    vat,
    stampDuty,
    totalPremium,
    breakdown: calcBreakdown = {},
    formData = {}
  } = result;
  
  const {
    sumInsured = 0,
    trailorSumInsured = 0,
    totalSeats: seats = 0,
    ageOfVehicle = 0,
    ncdYears = '0',
    voluntaryExcess = '0',
    isDirectDiscount = false,
    isPrivateRent = false,
    isTowingRequired = false,
    isRSMTCoverage = false,
    rsmtCoverageType = 'vehicle'
  } = formData;
  
  const formatCurrency = (value) => {
    return parseFloat(value || 0).toFixed(2);
  };
  
  // Calculate intermediate values correctly
  // Step 1: Basic premium after fixed deduction
  const basicPremium = sumInsured * (isGovernment ? 0.0075 : 0.0125);
  const fixedDeduction = isGovernment ? 2000 : (seats <= 18 ? 2000 : 2500);
  const afterFixedDeduction = basicPremium - fixedDeduction;
  
  // Step 2: Add age loading
  const ageLoadingAmount = afterFixedDeduction * (calcBreakdown.ageLoading || 0);
  const afterAgeLoading = afterFixedDeduction + ageLoadingAmount;
  
  // Step 3: Apply voluntary excess discount
  const voluntaryExcessDiscountAmount = afterAgeLoading * (calcBreakdown.voluntaryExcessDiscount || 0);
  const afterVoluntaryExcess = afterAgeLoading - voluntaryExcessDiscountAmount;
  
  // Step 4: Apply NCD discount
  const ncdDiscountAmount = afterVoluntaryExcess * (calcBreakdown.ncdDiscount || 0);
  const afterNCD = afterVoluntaryExcess - ncdDiscountAmount;
  
  // Step 5: Apply special discounts
  let afterSpecialDiscounts = afterNCD;
  let specialDiscountsAmount = 0;
  if (!isGovernment) {
    const specialDiscountRate = (isPrivateRent ? 0.25 : 0) + (isDirectDiscount ? 0.025 : 0);
    specialDiscountsAmount = afterNCD * specialDiscountRate;
    afterSpecialDiscounts = afterNCD - specialDiscountsAmount;
  }

  return (
    <>
      {/* === Basic Premium === */}
      <tr>
        <td className="fw-bold">Basic Premium</td>
        <td className="text-end fw-bold"></td>
      </tr>
      <tr>
        <td>As per the Seat Capacity ({seats} seats)</td>
        <td className="text-end"></td>
      </tr>
      <tr>
        <td className="ps-4">
          {isGovernment ? '0.75% of Sum Insured' : '1.25% of Sum Insured'}
        </td>
        <td className="text-end">
          {formatCurrency(basicPremium)}
        </td>
      </tr>
      
      {/* === Fixed Deduction === */}
      <tr>
        <td className="pt-3">Less: Fixed Deduction</td>
        <td className="text-end"></td>
      </tr>
      <tr>
        <td className="ps-4">
          {isGovernment ? 'All Seat (Rs. 2000)' : 
           (seats <= 18 ? 'Below 18 Seat (Rs. 2000)' : 'Above 18 Seat (Rs. 2500)')}
        </td>
        <td className="text-end">
          {formatCurrency(fixedDeduction)}
        </td>
      </tr>
      
      {/* === Premium After Fixed Deductions === */}
      <tr>
        <td className="pt-3 ps-4 fw-bold">Subtotal After Fixed Deductions</td>
        <td className="text-end fw-bold">
          {formatCurrency(afterFixedDeduction)}
        </td>
      </tr>
      
      {/* === Age Loading === */}
      {calcBreakdown.ageLoading > 0 && (
        <>
          <tr>
            <td className="pt-3">Add: Old Vehicle Loading ({(calcBreakdown.ageLoading * 100).toFixed(0)}%)</td>
            <td className="text-end">
              {formatCurrency(ageLoadingAmount)}
            </td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold">Subtotal After Age Loading</td>
            <td className="text-end fw-bold">
              {formatCurrency(afterAgeLoading)}
            </td>
          </tr>
        </>
      )}
      
      {/* === Voluntary Excess Discount === */}
      {calcBreakdown.voluntaryExcessDiscount > 0 && (
        <>
          <tr>
            <td className="pt-3">Less: Voluntary Excess ({voluntaryExcess})</td>
            <td className="text-end">
              {formatCurrency(voluntaryExcessDiscountAmount)}
            </td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold">Subtotal After Voluntary Excess</td>
            <td className="text-end fw-bold">
              {formatCurrency(afterVoluntaryExcess)}
            </td>
          </tr>
        </>
      )}
      
      {/* === NCD Discount === */}
      {calcBreakdown.ncdDiscount > 0 && (
        <>
          <tr>
            <td className="pt-3">Less: No Claim Discount ({ncdYears} Years)</td>
            <td className="text-end">
              {formatCurrency(ncdDiscountAmount)}
            </td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold">Subtotal After NCD</td>
            <td className="text-end fw-bold">
              {formatCurrency(afterNCD)}
            </td>
          </tr>
        </>
      )}
      
      {/* === Special Discounts === */}
      {!isGovernment && specialDiscountsAmount > 0 && (
        <>
          <tr>
            <td className="pt-3">Less: Special Discounts</td>
            <td className="text-end"></td>
          </tr>
          {isPrivateRent && (
            <tr>
              <td className="ps-4">Private Rent (25%)</td>
              <td className="text-end">
                {formatCurrency(afterNCD * 0.25)}
              </td>
            </tr>
          )}
          {isDirectDiscount && (
            <tr>
              <td className="ps-4">Direct Discount (2.5%)</td>
              <td className="text-end">
                {formatCurrency(afterNCD * 0.025)}
              </td>
            </tr>
          )}
          <tr>
            <td className="ps-4 fw-bold">Subtotal After Special Discounts</td>
            <td className="text-end fw-bold">
              {formatCurrency(afterSpecialDiscounts)}
            </td>
          </tr>
        </>
      )}
            
      {/* === Final OD Premium === */}
      <tr>
        <td className="pt-3 ps-4 fw-bold">Final Own Damage Premium</td>
        <td className="text-end fw-bold">
          {formatCurrency(odPremium)}
        </td>
      </tr>
      
      {/* === Third Party Premium === */}
      <tr>
        <td className="pt-3 fw-bold">Third Party Premium</td>
        <td className="text-end fw-bold"></td>
      </tr>
      <tr>
        <td className="ps-4">
          {isGovernment ? 
            (seats <= 20 ? 'Below 20 Seat' : 'Above 20 Seat') : 
            (seats < 14 ? 'Below 14 Seat' : 
             seats <= 18 ? '15-18 Seat' : 
             seats <= 35 ? '19-35 Seat' : 'Above 35 Seat')}
        </td>
        <td className="text-end">
          {formatCurrency(tpPremiumBeforeNCD)}
        </td>
      </tr>
      
      {calcBreakdown.ncdDiscount > 0 && (
        <>
          <tr>
            <td className="pt-3 ps-4">Less: No Claim Discount</td>
            <td className="text-end">
              {formatCurrency(tpPremiumBeforeNCD * calcBreakdown.ncdDiscount)}
            </td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold">Final TP Premium</td>
            <td className="text-end fw-bold">
              {formatCurrency(tpPremium)}
            </td>
          </tr>
        </>
      )}
      
      {calcBreakdown.ncdDiscount === 0 && (
        <tr>
          <td className="ps-4 fw-bold">Final TP Premium</td>
          <td className="text-end fw-bold">
            {formatCurrency(tpPremium)}
          </td>
        </tr>
      )}
      
      {/* === Seat Accident Covers === */}
      {parseFloat(seatPremium) > 0 && seatBreakdown && (
        <>
          <tr>
            <td className="pt-3 fw-bold">Seat Accident Covers</td>
            <td className="text-end fw-bold"></td>
          </tr>
          <tr>
            <td className="ps-4">Driver</td>
            <td className="text-end">
              {formatCurrency(seatBreakdown.driver)}
            </td>
          </tr>
          <tr>
            <td className="ps-4">Passenger (x{seatBreakdown.passengerCount})</td>
            <td className="text-end">
              {formatCurrency(seatBreakdown.passenger)}
            </td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold">Total Seat Premium</td>
            <td className="text-end fw-bold">
              {formatCurrency(seatPremium)}
            </td>
          </tr>
        </>
      )}
      
      {/* === RSMT === */}
      {parseFloat(rsmtPremium) > 0 && (
        <>
          <tr>
            <td className="pt-3 fw-bold">RSD, MD and Terrorism</td>
            <td className="text-end fw-bold"></td>
          </tr>
          <tr>
            <td className="ps-4">RSD, MD and Terrorism for Vehicle (0.20% of Sum Insured)</td>
            <td className="text-end">
              {formatCurrency(rsmtBreakdown?.vehicle || 0)}
            </td>
          </tr>
          {parseFloat(rsmtBreakdown?.driver || 0) > 0 && (
            <tr>
              <td className="ps-4">RSD, MD and Terrorism for Driver (0.025% of Rs. 500,000)</td>
              <td className="text-end">
                {formatCurrency(rsmtBreakdown?.driver || 0)}
              </td>
            </tr>
          )}
          {parseFloat(rsmtBreakdown?.passenger || 0) > 0 && (
            <tr>
              <td className="ps-4">RSD, MD and Terrorism for Passenger (0.025% of Rs. 500,000)</td>
              <td className="text-end">
                {formatCurrency(rsmtBreakdown?.passenger || 0)}
              </td>
            </tr>
          )}
          <tr>
            <td className="ps-4 fw-bold">Total RSMT Premium</td>
            <td className="text-end fw-bold">
              {formatCurrency(rsmtPremium)}
            </td>
          </tr>
        </>
      )}
      
       {/* === Towing Charge === */}
      {parseFloat(towingCharge) > 0 && (
        <tr>
          <td className="pt-3">Add: Towing Charge</td>
          <td className="text-end fw-bold">
            {formatCurrency(towingCharge)}
          </td>
        </tr>
      )}
      
      {/* === Grand Subtotal (A+B+C+D) === */}
      <tr>
        <td className="pt-3 fw-bold">Total (A+B+C+D)</td>
        <td className="text-end fw-bold">
          {formatCurrency(subtotal)}
        </td>
      </tr>
      
      {/* === Taxes === */}
      <tr>
        <td className="pt-3">Add: VAT 13%</td>
        <td className="text-end">
          {formatCurrency(vat)}
        </td>
      </tr>
      <tr>
        <td className="pt-3">Stamp Duty</td>
        <td className="text-end">
          {formatCurrency(stampDuty)}
        </td>
      </tr>
      
      {/* === Final Total === */}
      <tr className="table-warning">
        <td className="fw-bold fs-5">Total Premium Payable</td>
        <td className="text-end fw-bold fs-5">
          {formatCurrency(totalPremium)}
        </td>
      </tr>
    </>
  );
};

export default PassengerBusBreakdown;