// src/components/calculators/Result/ElectricMotorcycleBreakdown.jsx
import React from 'react';

const ElectricMotorcycleBreakdown = ({ result, isGovernment }) => {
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

  const wattage = parseInt(formData.wattage) || 0;
  const ageOfVehicle = parseInt(formData.ageOfVehicle) || 0;
  const ncdYears = formData.ncdYears || '0';
  const voluntaryExcess = parseInt(formData.voluntaryExcess) || 0;
  const isDirectDiscount = formData.isDirectDiscount || false;
  const isEcoFriendly = formData.isEcoFriendly || true;
  const isTowingRequired = formData.isTowingRequired || false;
  const rsmtCoverageType = formData.rsmtCoverageType || 'vehicle';

  const formatCurrency = (value) => {
    return parseFloat(value || 0).toFixed(2);
  };

  // Calculate intermediate values
  const afterAgeLoading = parseFloat(odPremiumBeforeDiscounts);

  // Amount after Voluntary Excess
  const voluntaryExcessDiscountAmount = afterAgeLoading * (calcBreakdown.voluntaryExcessDiscount || 0);
  const afterVoluntaryExcess = afterAgeLoading - voluntaryExcessDiscountAmount;

  // Amount after NCD
  const ncdDiscountAmount = afterVoluntaryExcess * (calcBreakdown.ncdDiscount || 0);
  const afterNCD = afterVoluntaryExcess - ncdDiscountAmount;

  // Amount after Eco-Friendly Discount (25% for electric vehicles)
  let afterEcoFriendlyDiscount = afterNCD;
  let ecoFriendlyDiscountAmount = 0;
  if (isEcoFriendly) { // Always available (no government restriction)
    ecoFriendlyDiscountAmount = afterNCD * 0.25;
    afterEcoFriendlyDiscount = afterNCD - ecoFriendlyDiscountAmount;
  }

  // Amount after Direct Discount (2.5%)
  let afterDirectDiscount = afterEcoFriendlyDiscount;
  let directDiscountAmount = 0;
  if (isDirectDiscount) {
    directDiscountAmount = afterEcoFriendlyDiscount * 0.025;
    afterDirectDiscount = afterEcoFriendlyDiscount - directDiscountAmount;
  }

  return (
    <>
      {/* === Own Damage Premium === */}
      <tr>
        <td className="fw-bold">Own Damage Premium</td>
        <td className="text-end fw-bold"></td>
      </tr>
      <tr>
        <td>Basic Rate (1.5% of Sum Insured)</td>
        <td className="text-end">
          {formatCurrency(afterAgeLoading)}
        </td>
      </tr>
      {calcBreakdown.ageLoading > 0 && (
        <>
          <tr>
            <td className="ps-4">Add: Age Loading ({(calcBreakdown.ageLoading * 100).toFixed(0)}%)</td>
            <td className="text-end">
              {formatCurrency(parseFloat(odPremiumBeforeDiscounts) * calcBreakdown.ageLoading)}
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

      {/* === Eco-Friendly Discount === */}
      {isEcoFriendly && (
        <>
          <tr>
            <td className="pt-3">Less: Eco-Friendly Discount (25%)</td>
            <td className="text-end">
              {formatCurrency(ecoFriendlyDiscountAmount)}
            </td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold">Subtotal After Eco-Friendly Discount</td>
            <td className="text-end fw-bold">
              {formatCurrency(afterEcoFriendlyDiscount)}
            </td>
          </tr>
        </>
      )}

      {/* === Direct Discount === */}
      {isDirectDiscount && (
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
        <td className="ps-4">
          {wattage <= 800 ? 'Below 800 Watt' :
            wattage <= 1200 ? '800 Watt to 1200 Watt' : 'Above 1200 Watt'}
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

      {/* === RSMT === */}
      {parseFloat(rsmtPremium) > 0 && (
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
        <td className="pt-3 fw-bold">Subtotal (OD + TP + RSMT + Towing)</td>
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

export default ElectricMotorcycleBreakdown;