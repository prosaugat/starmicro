// src/components/calculators/Result/PassengerBusBreakdown.jsx
import React from 'react';

const PassengerBusBreakdown = ({ result, isGovernment }) => {
  const {
    odPremium,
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
    formData = {}
  } = result;

  const {
    sumInsured = 0,
    totalSeats: seats = 0,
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

  const {
    voluntaryExcessAmount = 0,
    afterVoluntaryExcess = 0,
    ncdAmount = 0,
    afterNCD = 0,
    specialDiscountAmount = 0,
    afterSpecialDiscounts = 0
  } = result.discountBreakdown || {};

  const getSpecialDiscountLabel = () => {
    const labels = [];
    if (isPrivateRent) labels.push('Private Rent');
    if (isDirectDiscount) labels.push('Direct');
    return labels.length ? ` (${labels.join(' + ')})` : '';
  };

  // Basic OD values from odBreakdown
  const basicPremium = result.odBreakdown?.basePremium || 0;
  const fixedDeduction = result.odBreakdown?.fixedDeduction || 0;
  const afterFixedDeduction = result.odBreakdown?.premiumAfterDeduction || 0;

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
        <td className="text-end">{formatCurrency(basicPremium)}</td>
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
        <td className="text-end">{formatCurrency(fixedDeduction)}</td>
      </tr>

      <tr>
        <td className="pt-3 ps-4 fw-bold">Subtotal After Fixed Deductions</td>
        <td className="text-end fw-bold">{formatCurrency(afterFixedDeduction)}</td>
      </tr>

      {/* === Age Loading === */}
      {result.odBreakdown?.premiumWithAgeLoading > afterFixedDeduction && (
        <>
          <tr>
            <td className="pt-3">Add: Old Vehicle Loading ({(result.breakdown.ageLoading * 100).toFixed(0)}%)</td>
            <td className="text-end">
              {formatCurrency(result.odBreakdown.premiumWithAgeLoading - afterFixedDeduction)}
            </td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold">Subtotal After Age Loading</td>
            <td className="text-end fw-bold">
              {formatCurrency(result.odBreakdown.premiumWithAgeLoading)}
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
      {!isGovernment && parseFloat(specialDiscountAmount) > 0 && (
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
        <td className="pt-3 ps-4 fw-bold">Final Own Damage Premium</td>
        <td className="text-end fw-bold">{formatCurrency(odPremium)}</td>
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
        <td className="text-end">{formatCurrency(tpPremiumBeforeNCD)}</td>
      </tr>

      {result.breakdown.ncdDiscount > 0 && (
        <>
          <tr>
            <td className="pt-3 ps-4">Less: No Claim Discount</td>
            <td className="text-end">
              {formatCurrency(tpPremiumBeforeNCD * result.breakdown.ncdDiscount)}
            </td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold">Final TP Premium</td>
            <td className="text-end fw-bold">{formatCurrency(tpPremium)}</td>
          </tr>
        </>
      )}

      {result.breakdown.ncdDiscount === 0 && (
        <tr>
          <td className="ps-4 fw-bold">Final TP Premium</td>
          <td className="text-end fw-bold">{formatCurrency(tpPremium)}</td>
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
            <td className="text-end">{formatCurrency(seatBreakdown.driver)}</td>
          </tr>
          <tr>
            <td className="ps-4">Passenger (x{seatBreakdown.passengerCount})</td>
            <td className="text-end">{formatCurrency(seatBreakdown.passenger)}</td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold">Total Seat Premium</td>
            <td className="text-end fw-bold">{formatCurrency(seatPremium)}</td>
          </tr>
        </>
      )}

      {/* === RSMT === */}
      {parseFloat(rsmtPremium) > 0 && isRSMTCoverage && (
        <>
          <tr>
            <td className="pt-3 fw-bold">RSD, MD and Terrorism</td>
            <td className="text-end fw-bold"></td>
          </tr>
          <tr>
            <td className="ps-4">RSD, MD and Terrorism for Vehicle (0.20% of Sum Insured)</td>
            <td className="text-end">{formatCurrency(rsmtBreakdown?.vehicle || 0)}</td>
          </tr>
          {parseFloat(rsmtBreakdown?.driver || 0) > 0 && (
            <tr>
              <td className="ps-4">RSD, MD and Terrorism for Driver (0.025% of Rs. 500,000)</td>
              <td className="text-end">{formatCurrency(rsmtBreakdown?.driver || 0)}</td>
            </tr>
          )}
          {parseFloat(rsmtBreakdown?.passenger || 0) > 0 && (
            <tr>
              <td className="ps-4">RSD, MD and Terrorism for Passenger (0.025% of Rs. 500,000)</td>
              <td className="text-end">{formatCurrency(rsmtBreakdown?.passenger || 0)}</td>
            </tr>
          )}
          <tr>
            <td className="ps-4 fw-bold">Total RSMT Premium</td>
            <td className="text-end fw-bold">{formatCurrency(rsmtPremium)}</td>
          </tr>
        </>
      )}

      {/* === Towing Charge === */}
      {parseFloat(towingCharge) > 0 && (
        <tr>
          <td className="pt-3">Add: Towing Charge</td>
          <td className="text-end fw-bold">{formatCurrency(towingCharge)}</td>
        </tr>
      )}

      {/* === Grand Subtotal === */}
      <tr>
        <td className="pt-3 fw-bold">Total (A+B+C+D)</td>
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

export default PassengerBusBreakdown;