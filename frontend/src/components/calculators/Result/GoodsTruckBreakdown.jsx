// src/components/calculators/Result/GoodsTruckBreakdown.jsx
import React from 'react';

const GoodsTruckBreakdown = ({ result, isGovernment }) => {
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
    goodsCarryingCapacity = 0,
    ageOfVehicle = 0,
    ncdYears = '0',
    voluntaryExcess = '0',
    isDirectDiscount = false,
    isOwnGoodsCarrying = false,
    isTowingRequired = false,
    rsmtCoverage = false,
    rsmtCoverageType = 'vehicle'
  } = formData;
  
  const formatCurrency = (value) => {
    return parseFloat(value || 0).toFixed(2);
  };

  // Get precomputed discount amounts from the result
  const { 
    voluntaryExcessAmount = 0, 
    afterVoluntaryExcess = 0, 
    ncdAmount = 0, 
    afterNCD = 0, 
    specialDiscountAmount = 0, 
    afterSpecialDiscounts = 0 
  } = result.discountBreakdown || {};

  return (
    <>
      {/* === Basic Premium === */}
      <tr>
        <td className="fw-bold">Basic Premium</td>
        <td className="text-end fw-bold"></td>
      </tr>
      <tr>
        <td>As per the Loading Capacity ({goodsCarryingCapacity} Ton)</td>
        <td className="text-end"></td>
      </tr>
      <tr>
        <td className="ps-4">
          {isGovernment ? '0.75% of Sum Insured' : '1.25% of Sum Insured'}
        </td>
        <td className="text-end">
          {formatCurrency(sumInsured * (isGovernment ? 0.0075 : 0.0125))}
        </td>
      </tr>
      
      {/* === Extra Loading Capacity === */}
      {goodsCarryingCapacity > 3 && (
        <>
          <tr>
            <td className="pt-3">Add: Extra Loading Capacity</td>
            <td className="text-end"></td>
          </tr>
          <tr>
            <td className="ps-4">Rs. 500 per ton exceeding 3 tons</td>
            <td className="text-end">
              {formatCurrency((goodsCarryingCapacity - 3) * 500)}
            </td>
          </tr>
        </>
      )}
      
      <tr>
        <td className="ps-4 fw-bold">Subtotal After Extra Loading</td>
        <td className="text-end fw-bold">
          {formatCurrency(result.odBreakdown?.premiumAfterExtraLoading || 0)}
        </td>
      </tr>
      
      {/* === Fixed Deduction === */}
      <tr>
        <td className="pt-3">Less: Fixed Deduction</td>
        <td className="text-end"></td>
      </tr>
      <tr>
        <td className="ps-4">
          {goodsCarryingCapacity <= 3 ? 'Below 3 Ton (Rs. 1500)' : 'Above 3.01 Ton (Rs. 3000)'}
        </td>
        <td className="text-end">
          {formatCurrency(result.odBreakdown?.fixedDeduction || 0)}
        </td>
      </tr>
      
      <tr>
        <td className="ps-4 fw-bold">Subtotal After Fixed Deduction</td>
        <td className="text-end fw-bold">
          {formatCurrency(result.odBreakdown?.premiumAfterDeduction || 0)}
        </td>
      </tr>
      
      {/* === Age Loading === */}
      {calcBreakdown.ageLoading > 0 && (
        <>
          <tr>
            <td className="pt-3">Add: Old Vehicle Loading ({(calcBreakdown.ageLoading * 100).toFixed(0)}%)</td>
            <td className="text-end">
              {formatCurrency(result.odBreakdown?.premiumWithAgeLoading - result.odBreakdown?.premiumAfterDeduction)}
            </td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold">Subtotal After Age Loading</td>
            <td className="text-end fw-bold">
              {formatCurrency(result.odBreakdown?.premiumWithAgeLoading || 0)}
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
              {formatCurrency(voluntaryExcessAmount)} {/* Use precomputed value */}
            </td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold">Subtotal After Voluntary Excess</td>
            <td className="text-end fw-bold">
              {formatCurrency(afterVoluntaryExcess)} {/* Use precomputed value */}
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
              {formatCurrency(ncdAmount)} {/* Use precomputed value */}
            </td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold">Subtotal After NCD</td>
            <td className="text-end fw-bold">
              {formatCurrency(afterNCD)} {/* Use precomputed value */}
            </td>
          </tr>
        </>
      )}
      
      {/* === Special Discounts === */}
      {!isGovernment && specialDiscountAmount > 0 && (
        <>
          <tr>
            <td className="pt-3">Less: Special Discounts</td>
            <td className="text-end"></td>
          </tr>
          {isOwnGoodsCarrying && (
            <tr>
              <td className="ps-4">Not Used for Own Goods Carrying (25%)</td>
              <td className="text-end">
                {formatCurrency(specialDiscountAmount * (isOwnGoodsCarrying ? 1 : 0))}
              </td>
            </tr>
          )}
          {isDirectDiscount && (
            <tr>
              <td className="ps-4">Direct Discount (2.5%)</td>
              <td className="text-end">
                {formatCurrency(specialDiscountAmount * (isDirectDiscount ? 1 : 0))}
              </td>
            </tr>
          )}
          <tr>
            <td className="ps-4 fw-bold">Subtotal After Special Discounts</td>
            <td className="text-end fw-bold">
              {formatCurrency(afterSpecialDiscounts)} {/* Use precomputed value */}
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
        <td className="ps-4">
          {goodsCarryingCapacity <= 3 ? 'Below 3 Ton' : 'Above 3.01 Ton'}
        </td>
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
      {parseFloat(seatPremium) > 0 && seatBreakdown && (
        <>
          <tr>
            <td className="pt-3 fw-bold">Seat Accident Covers</td>
            <td className="text-end fw-bold"></td>
          </tr>
          {seatBreakdown.driver > 0 && (
            <tr>
              <td className="ps-4">Driver (x{seatBreakdown.driverCount})</td>
              <td className="text-end">
                {formatCurrency(seatBreakdown.driver)}
              </td>
            </tr>
          )}
          {seatBreakdown.passenger > 0 && (
            <tr>
              <td className="ps-4">Passenger (x{seatBreakdown.passengerCount})</td>
              <td className="text-end">
                {formatCurrency(seatBreakdown.passenger)}
              </td>
            </tr>
          )}
          {seatBreakdown.helper > 0 && (
            <tr>
              <td className="ps-4">Helper (x{seatBreakdown.helperCount})</td>
              <td className="text-end">
                {formatCurrency(seatBreakdown.helper)}
              </td>
            </tr>
          )}
          {seatBreakdown.conductor > 0 && (
            <tr>
              <td className="ps-4">Conductor (x{seatBreakdown.conductorCount})</td>
              <td className="text-end">
                {formatCurrency(seatBreakdown.conductor)}
              </td>
            </tr>
          )}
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
          {parseFloat(rsmtBreakdown?.helper || 0) > 0 && (
            <tr>
              <td className="ps-4">RSD, MD and Terrorism for Helper (0.025% of Rs. 500,000)</td>
              <td className="text-end">
                {formatCurrency(rsmtBreakdown?.helper || 0)}
              </td>
            </tr>
          )}
          {parseFloat(rsmtBreakdown?.conductor || 0) > 0 && (
            <tr>
              <td className="ps-4">RSD, MD and Terrorism for Conductor (0.025% of Rs. 500,000)</td>
              <td className="text-end">
                {formatCurrency(rsmtBreakdown?.conductor || 0)}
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

export default GoodsTruckBreakdown;