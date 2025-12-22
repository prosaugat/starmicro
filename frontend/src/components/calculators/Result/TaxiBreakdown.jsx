// src/components/calculators/Result/TaxiBreakdown.jsx
import React from 'react';

const TaxiBreakdown = ({ result, isGovernment }) => {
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
    breakdown: calcBreakdown,
    formData
  } = result;
  
  const cubicCapacity = parseInt(formData.cubicCapacity) || 0;
  const ageOfVehicle = parseInt(formData.ageOfVehicle) || 0;
  const ncdYears = formData.ncdYears || '0';
  const voluntaryExcess = parseInt(formData.voluntaryExcess) || 0;
  const isDirectDiscount = formData.isDirectDiscount || false;
  const isTowingRequired = formData.isTowingRequired || false;
  const totalSeats = parseInt(formData.totalSeats) || 5;
  
  const formatCurrency = (value) => {
    return parseFloat(value || 0).toFixed(2);
  };
  
  // Calculate intermediate values from odBreakdown
  const basePremium = parseFloat(result.odBreakdown?.basePremium || 0);
  const fixedAddition = parseFloat(result.odBreakdown?.fixedAddition || 0);
  const afterFixedAddition = basePremium + fixedAddition;
  const agewithafterFixedAddition=afterFixedAddition * (1 + calcBreakdown.ageLoading)
  // Amount after Voluntary Excess
  const voluntaryExcessDiscountAmount = agewithafterFixedAddition * (calcBreakdown.voluntaryExcessDiscount || 0);
  const afterVoluntaryExcess = agewithafterFixedAddition - voluntaryExcessDiscountAmount;
  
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

  // CC category display
  const ccCategory = result.odBreakdown?.ccCategory || '<1000cc';
  const ccCategoryDisplay = {
    '<1000cc': 'Below 1000 CC',
    '1000-1600cc': '1000CC to 1600CC',
    '>1600cc': 'Above 1600 CC'
  }[ccCategory];

  return (
    <>
      {/* === Basic Premium === */}
      <tr>
        <td className="fw-bold">Basic Premium</td>
        <td className="text-end fw-bold"></td>
      </tr>
      <tr>
        <td>As per the CC</td>
        <td className="text-end"></td>
      </tr>
      <tr>
        <td className="ps-4">All CC (2.00% of Sum Insured)</td>
        <td className="text-end">
          {formatCurrency(basePremium)}
        </td>
      </tr>
      
      {/* === Fixed Addition === */}
      <tr>
        <td className="pt-3">Add: Fixed Addition</td>
        <td className="text-end"></td>
      </tr>
      <tr>
        <td className="ps-4">{ccCategoryDisplay}</td>
        <td className="text-end">
          {formatCurrency(fixedAddition)}
        </td>
      </tr>
      <tr>
        <td className="ps-4 fw-bold">Subtotal After Fixed Addition</td>
        <td className="text-end fw-bold">
          {formatCurrency(afterFixedAddition)}
        </td>
      </tr>
      
      {/* === Age Loading === */}
      {calcBreakdown.ageLoading > 0 && (
        <>
          <tr>
            <td className="pt-3">Add: Old Vehicle Loading ({(calcBreakdown.ageLoading * 100).toFixed(0)}%)</td>
            <td className="text-end">
              {formatCurrency(afterFixedAddition * calcBreakdown.ageLoading)}
            </td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold">Subtotal After Age Loading</td>
            <td className="text-end fw-bold">
              {formatCurrency(afterFixedAddition * (1 + calcBreakdown.ageLoading))}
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
        <td className="ps-4">{ccCategoryDisplay}</td>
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

export default TaxiBreakdown;