// src/components/calculators/Result/ElectricCarBreakdown.jsx
import React from 'react';

const ElectricCarBreakdown = ({ result, isGovernment }) => {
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
    kilowatt = 0,
    totalSeats = 5,
    ageOfVehicle = 0,
    ncdYears = '0',
    voluntaryExcess = '0',
    isDirectDiscount = false,
    isTowingRequired = false,
    rsmtCoverage = false,
    rsmtCoverageType = 'vehicle'
  } = formData;
  
  const formatCurrency = (value) => {
    return parseFloat(value || 0).toFixed(2);
  };
  
  const kwCategory = result.odBreakdown?.kwCategory || '<20kw';
  const kwCategoryDisplay = kwCategory === '<20kw' ? 'Below 20 kW' : 'Above 20 kW';
  
  // Calculate intermediate values from breakdown
  const basePremiumBelow20Lakh = result.odBreakdown?.first20Lakh * result.odBreakdown?.baseRates?.below20Lakh || 0;
  const basePremiumAbove20Lakh = result.odBreakdown?.above20LakhPremium || 0;
  const totalBasePremium = basePremiumBelow20Lakh + basePremiumAbove20Lakh;
  const kwDiscount = result.odBreakdown?.kwDiscount || 0;
  const afterKWDiscount = totalBasePremium - kwDiscount;
  
  // Amount after Age Loading
  const ageLoadingAmount = afterKWDiscount * (calcBreakdown.ageLoading || 0);
  const afterAgeLoading = afterKWDiscount + ageLoadingAmount;
  
  // Amount after Voluntary Excess
  const voluntaryExcessDiscountAmount = afterAgeLoading * (calcBreakdown.voluntaryExcessDiscount || 0);
  const afterVoluntaryExcess = afterAgeLoading - voluntaryExcessDiscountAmount;
  
  // Amount after NCD
  const ncdDiscountAmount = afterVoluntaryExcess * (calcBreakdown.ncdDiscount || 0);
  const afterNCD = afterVoluntaryExcess - ncdDiscountAmount;
  
  // Amount after Direct Discount
  let afterDirectDiscount = afterNCD;
  let directDiscountAmount = 0;
  if (isDirectDiscount && !isGovernment) {
    directDiscountAmount = afterNCD * 0.025;
    afterDirectDiscount = afterNCD - directDiscountAmount;
  }

  return (
    <>
      {/* === Own Damage Premium === */}
      <tr>
        <td className="fw-bold">Own Damage Premium</td>
        <td className="text-end fw-bold"></td>
      </tr>
      <tr>
        <td>Basic Premium</td>
        <td className="text-end"></td>
      </tr>
      <tr>
        <td className="ps-4">
          Below 20 Lakh ({kwCategoryDisplay})
        </td>
        <td className="text-end">
          {formatCurrency(basePremiumBelow20Lakh)}
        </td>
      </tr>
      {result.odBreakdown?.remainingSumInsured > 0 && (
        <tr>
          <td className="ps-4">
            Above 20 Lakh
          </td>
          <td className="text-end">
            {formatCurrency(basePremiumAbove20Lakh)}
          </td>
        </tr>
      )}
      
      {/* === kW Discount === */}
      <tr>
        <td className="pt-3">Less: kW Discount</td>
        <td className="text-end">
          {formatCurrency(kwDiscount)}
        </td>
      </tr>
      <tr>
        <td className="ps-4 fw-bold">Subtotal After kW Discount</td>
        <td className="text-end fw-bold">
          {formatCurrency(afterKWDiscount)}
        </td>
      </tr>
      
      {/* === Age Loading === */}
      {calcBreakdown.ageLoading > 0 && (
        <>
          <tr>
            <td className="pt-3">Add: Age Loading ({(calcBreakdown.ageLoading * 100).toFixed(0)}%)</td>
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
      
      {/* === Direct Discount === */}
      {isDirectDiscount && !isGovernment && (
        <>
          <tr>
            <td className="pt-3">Less: Direct Discount (2.5%)</td>
            <td className="text-end">
              {formatCurrency(directDiscountAmount)}
            </td>
          </tr>
        </>
      )}
      
      {/* === Final OD Premium === */}
      <tr>
        <td className="ps-4 fw-bold">Final Own Damage Premium</td>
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
        <td className="ps-4">{kwCategoryDisplay}</td>
        <td className="text-end">
          {formatCurrency(tpPremiumBeforeNCD)}
        </td>
      </tr>
      
      {calcBreakdown.ncdDiscount > 0 && (
        <>
          <tr>
            <td className="ps-4">Less: No Claim Discount</td>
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
      {parseFloat(seatPremium) > 0 && (
        <>
          <tr>
            <td className="pt-3 fw-bold">Seat Accident Covers</td>
            <td className="text-end fw-bold"></td>
          </tr>
          <tr>
            <td className="ps-4">Driver</td>
            <td className="text-end">
              {formatCurrency(isGovernment ? 600 : 700)}
            </td>
          </tr>
          <tr>
            <td className="ps-4">Passenger (x{(totalSeats - 1)})</td>
            <td className="text-end">
              {formatCurrency((totalSeats - 1) * (isGovernment ? 600 : 700))}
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
      {parseFloat(rsmtPremium) > 0 && rsmtCoverage && (
        <>
          <tr>
            <td className="pt-3 fw-bold">RSD, MD and Terrorism</td>
            <td className="text-end fw-bold"></td>
          </tr>
          <tr>
            <td className="ps-4">RSD, MD and Terrorism for Vehicle (0.15% of Sum Insured)</td>
            <td className="text-end">
              {formatCurrency(rsmtBreakdown?.vehicle || 0)}
            </td>
          </tr>
          {rsmtCoverageType !== 'vehicle' && parseFloat(rsmtBreakdown?.driver || 0) > 0 && (
            <tr>
              <td className="ps-4">RSD, MD and Terrorism for Driver (0.025% of Rs. 500,000)</td>
              <td className="text-end">
                {formatCurrency(rsmtBreakdown?.driver || 0)}
              </td>
            </tr>
          )}
          {rsmtCoverageType === 'full' && parseFloat(rsmtBreakdown?.passenger || 0) > 0 && (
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
      
      {/* === Towing === */}
      {parseFloat(towingCharge) > 0 && (
        <tr>
          <td className="pt-3 fw-bold">Towing Charge</td>
          <td className="text-end fw-bold">
            {formatCurrency(towingCharge)}
          </td>
        </tr>
      )}
      
      {/* === Grand Subtotal (A+B+C+D) === */}
      <tr>
        <td className="pt-3 fw-bold">Subtotal (OD + TP + Seat + RSMT + Towing)</td>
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

export default ElectricCarBreakdown;