// src/components/calculators/Result/MotorcycleBreakdown.jsx
import React from 'react';

const MotorcycleBreakdown = ({ result, isGovernment }) => {
  const {
    odPremium,
    odPremiumBeforeDiscounts,
    tpPremiumBeforeNCD,
    tpPremium,
    rsmtPremium,
    rsmtBreakdown,
    towingCharge,
    subtotal,
    vat,
    stampDuty,
    totalPremium,
    breakdown: calcBreakdown = {},
    formData
  } = result;

  const cubicCapacity = parseInt(formData.cubicCapacity) || 0;
  const ncdYears = formData.ncdYears || '0';
  const voluntaryExcess = parseInt(formData.voluntaryExcess) || 0;
  const isDirectDiscount = formData.isDirectDiscount || false;

  const formatCurrency = (value) => {
    return parseFloat(value || 0).toFixed(2);
  };

  const {
    voluntaryExcessAmount = 0,
    afterVoluntaryExcess = 0,
    ncdAmount = 0,
    afterNCD = 0,
    specialDiscountAmount = 0,
    afterSpecialDiscounts = 0
  } = result.discountBreakdown || {};

  const getSpecialDiscountLabel = () => {
    return isDirectDiscount && !isGovernment ? ' (Direct)' : '';
  };

  return (
    <>
      {/* === Own Damage Premium === */}
      <tr>
        <td className="fw-bold">Own Damage Premium</td>
        <td className="text-end fw-bold"></td>
      </tr>
      <tr>
        <td>Basic Rate (1.5% of Sum Insured)</td>
        <td className="text-end">{formatCurrency(odPremiumBeforeDiscounts)}</td>
      </tr>
      {calcBreakdown.ageLoading > 0 && (
        <>
          <tr>
            <td className="ps-4">Add: Age Loading ({(calcBreakdown.ageLoading * 100).toFixed(0)}%)</td>
            <td className="text-end">
              {formatCurrency(result.odBreakdown?.premiumWithAgeLoading - parseFloat(odPremiumBeforeDiscounts))}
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

      {/* === Voluntary Excess === */}
      {parseFloat(voluntaryExcessAmount) > 0 && (
        <>
          <tr>
            <td className="pt-3">Less: Voluntary Excess ({voluntaryExcess})</td>
            <td className="text-end">{formatCurrency(voluntaryExcessAmount)}</td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold">Subtotal After Voluntary Excess</td>
            <td className="text-end fw-bold">{formatCurrency(afterVoluntaryExcess)}</td>
          </tr>
        </>
      )}

      {/* === NCD === */}
      {parseFloat(ncdAmount) > 0 && (
        <>
          <tr>
            <td className="pt-3">Less: No Claim Discount ({ncdYears} Years)</td>
            <td className="text-end">{formatCurrency(ncdAmount)}</td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold">Subtotal After NCD</td>
            <td className="text-end fw-bold">{formatCurrency(afterNCD)}</td>
          </tr>
        </>
      )}

      {/* === Special Discounts === */}
      {parseFloat(specialDiscountAmount) > 0 && (
        <>
          <tr>
            <td className="pt-3">Less: Special Discount{getSpecialDiscountLabel()}</td>
            <td className="text-end">{formatCurrency(specialDiscountAmount)}</td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold">Subtotal After Special Discounts</td>
            <td className="text-end fw-bold">{formatCurrency(afterSpecialDiscounts)}</td>
          </tr>
        </>
      )}

      {/* === Final OD Premium === */}
      <tr>
        <td className="ps-4 fw-bold">Final Own Damage Premium</td>
        <td className="text-end fw-bold">{formatCurrency(odPremium)}</td>
      </tr>

      {/* === Third Party === */}
      <tr>
        <td className="pt-3 fw-bold">Third Party Premium</td>
        <td className="text-end fw-bold"></td>
      </tr>
      <tr>
        <td className="ps-4">
          {cubicCapacity <= 150 ? 'Below 150 CC' :
            cubicCapacity <= 250 ? '150-250 CC' : 'Above 250 CC'}
        </td>
        <td className="text-end">{formatCurrency(tpPremiumBeforeNCD)}</td>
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
            <td className="text-end fw-bold">{formatCurrency(tpPremium)}</td>
          </tr>
        </>
      )}

      {calcBreakdown.ncdDiscount === 0 && (
        <tr>
          <td className="ps-4 fw-bold">Final TP Premium</td>
          <td className="text-end fw-bold">{formatCurrency(tpPremium)}</td>
        </tr>
      )}

      {/* === RSMT === */}
      {parseFloat(rsmtPremium) > 0 && (
        <>
          <tr>
            <td className="pt-3 fw-bold">RSD, MD and Terrorism</td>
            <td className="text-end fw-bold"></td>
          </tr>
          <tr>
            <td className="ps-4">RSD, MD and Terrorism for Vehicle</td>
            <td className="text-end">{formatCurrency(rsmtBreakdown?.vehicle || 0)}</td>
          </tr>
          {parseFloat(rsmtBreakdown?.driver || 0) > 0 && (
            <tr>
              <td className="ps-4">RSD, MD and Terrorism for Driver</td>
              <td className="text-end">{formatCurrency(rsmtBreakdown?.driver || 0)}</td>
            </tr>
          )}
          {parseFloat(rsmtBreakdown?.passenger || 0) > 0 && (
            <tr>
              <td className="ps-4">RSD, MD and Terrorism for Passenger</td>
              <td className="text-end">{formatCurrency(rsmtBreakdown?.passenger || 0)}</td>
            </tr>
          )}
          <tr>
            <td className="ps-4 fw-bold">Total RSMT Premium</td>
            <td className="text-end fw-bold">{formatCurrency(rsmtPremium)}</td>
          </tr>
        </>
      )}

      {/* === Towing === */}
      {parseFloat(towingCharge) > 0 && (
        <tr>
          <td className="pt-3 fw-bold">Towing Charge</td>
          <td className="text-end fw-bold">{formatCurrency(towingCharge)}</td>
        </tr>
      )}

      {/* === Grand Subtotal === */}
      <tr>
        <td className="pt-3 fw-bold">Subtotal (OD + TP + RSMT + Towing)</td>
        <td className="text-end fw-bold">{formatCurrency(subtotal)}</td>
      </tr>

      {/* === Taxes === */}
      <tr>
        <td className="pt-3">Add: VAT 13%</td>
        <td className="text-end">{formatCurrency(vat)}</td>
      </tr>
      <tr>
        <td className="pt-3">Stamp Duty</td>
        <td className="text-end">{formatCurrency(stampDuty)}</td>
      </tr>

      {/* === Final Total === */}
      <tr className="table-warning">
        <td className="fw-bold fs-5">Total Premium Payable</td>
        <td className="text-end fw-bold fs-5">{formatCurrency(totalPremium)}</td>
      </tr>
    </>
  );
};

export default MotorcycleBreakdown;