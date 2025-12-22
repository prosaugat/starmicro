import PrivateCarBreakdown from './PrivateCarBreakdown';
import MotorcycleBreakdown from './MotorcycleBreakdown';
import TempoBreakdown from './TempoBreakdown';
import { VehicleType } from '../../models/VehicleType';
import PassengerBusBreakdown from './PassengerBusBreakdown';
import TaxiBreakdown from './TaxiBreakdown';
import ElectricMotorcycleBreakdown from './ElectricMotorcycleBreakdown';
import ElectricCarBreakdown from './ElectricCarBreakDown';
import GoodsTruckBreakdown from './GoodsTruckBreakdown';

export const BreakdownComponentRegistry = {
  [VehicleType.private_car]: PrivateCarBreakdown,
  [VehicleType.motorcycle]: MotorcycleBreakdown,
  [VehicleType.electric_motorcycle]: ElectricMotorcycleBreakdown, // Can reuse or create separate
  [VehicleType.tempo]: TempoBreakdown,
  [VehicleType.passenger_bus]: PassengerBusBreakdown,
  [VehicleType.taxi]: TaxiBreakdown,
  [VehicleType.electric_car]: ElectricCarBreakdown,
  [VehicleType.goods_truck]: GoodsTruckBreakdown,
  // [VehicleType.tractor]: TractorBreakdown,
};

// Fallback generic breakdown component
export const GenericBreakdown = ({ result, isGovernment }) => {
  const {
    odPremium,
    odPremiumBeforeDiscounts,
    tpPremiumBeforeNCD,
    tpPremium,
    rsmtPremium,
    rsmtBreakdown = {},
    towingCharge,
    seatPremium,
    seatBreakdown = null,
    subtotal,
    vat,
    stampDuty,
    totalPremium,
    breakdown: calcBreakdown = {},
    formData = {}
  } = result;
  
  const formatCurrency = (value) => {
    return parseFloat(value || 0).toFixed(2);
  };
  
  const voluntaryExcess = parseInt(formData.voluntaryExcess) || 0;
  const ncdYears = formData.ncdYears || '0';
  const isDirectDiscount = formData.isDirectDiscount || false;
  const isPrivateRent = formData.isPrivateRent || false;
  const isEcoFriendly = formData.isEcoFriendly || true;
  const totalSeats = parseInt(formData.totalSeats) || 5;
  
  // Calculate intermediate values
  const afterAgeLoading = parseFloat(odPremiumBeforeDiscounts);
  const voluntaryExcessDiscountAmount = afterAgeLoading * (calcBreakdown.voluntaryExcessDiscount || 0);
  const afterVoluntaryExcess = afterAgeLoading - voluntaryExcessDiscountAmount;
  const ncdDiscountAmount = afterVoluntaryExcess * (calcBreakdown.ncdDiscount || 0);
  const afterNCD = afterVoluntaryExcess - ncdDiscountAmount;
  
  let afterSpecialDiscounts = afterNCD;
  let specialDiscountAmount = 0;
  
  if ((isDirectDiscount || isPrivateRent || isEcoFriendly) && !isGovernment) {
    const discountRate = (isDirectDiscount ? 0.025 : 0) + (isPrivateRent ? 0.25 : 0)+(isEcoFriendly?0.25:0);
    specialDiscountAmount = afterNCD * discountRate;
    afterSpecialDiscounts = afterNCD - specialDiscountAmount;
  }

  return (
    <>
      {/* Own Damage Premium */}
      <tr>
        <td className="fw-bold">Own Damage Premium</td>
        <td className="text-end fw-bold"></td>
      </tr>
      <tr>
        <td>Basic Premium</td>
        <td className="text-end">{formatCurrency(afterAgeLoading)}</td>
      </tr>
      
      {/* Voluntary Excess Discount */}
      {(calcBreakdown.voluntaryExcessDiscount || 0) > 0 && (
        <>
          <tr>
            <td className="ps-4">Less: Voluntary Excess ({voluntaryExcess})</td>
            <td className="text-end">-{formatCurrency(voluntaryExcessDiscountAmount)}</td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold">After Voluntary Excess</td>
            <td className="text-end fw-bold">{formatCurrency(afterVoluntaryExcess)}</td>
          </tr>
        </>
      )}
      
      {/* NCD Discount */}
      {(calcBreakdown.ncdDiscount || 0) > 0 && (
        <>
          <tr>
            <td className="ps-4">Less: No Claim Discount ({ncdYears} Years)</td>
            <td className="text-end">-{formatCurrency(ncdDiscountAmount)}</td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold">After NCD</td>
            <td className="text-end fw-bold">{formatCurrency(afterNCD)}</td>
          </tr>
        </>
      )}
      
      {/* Special Discounts */}
      {specialDiscountAmount > 0 && (
        <>
          <tr>
            <td className="ps-4">
              Less: {isDirectDiscount && isPrivateRent && isEcoFriendly ? 'Direct & Private Rent' : 
                     isDirectDiscount ? 'Direct' : 'Private Rent'} Discount
            </td>
            <td className="text-end">-{formatCurrency(specialDiscountAmount)}</td>
          </tr>
        </>
      )}
      
      <tr>
        <td className="ps-4 fw-bold">Final Own Damage Premium</td>
        <td className="text-end fw-bold">{formatCurrency(odPremium)}</td>
      </tr>
      
      {/* Third Party Premium */}
      <tr>
        <td className="pt-3 fw-bold">Third Party Premium</td>
        <td className="text-end fw-bold"></td>
      </tr>
      <tr>
        <td className="ps-4">Basic Premium</td>
        <td className="text-end">{formatCurrency(tpPremiumBeforeNCD)}</td>
      </tr>
      {(calcBreakdown.ncdDiscount || 0) > 0 && (
        <>
          <tr>
            <td className="ps-4">Less: No Claim Discount</td>
            <td className="text-end">-{formatCurrency(tpPremiumBeforeNCD * calcBreakdown.ncdDiscount)}</td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold">Final TP Premium</td>
            <td className="text-end fw-bold">{formatCurrency(tpPremium)}</td>
          </tr>
        </>
      )}
      {(calcBreakdown.ncdDiscount || 0) === 0 && (
        <tr>
          <td className="ps-4 fw-bold">Final TP Premium</td>
          <td className="text-end fw-bold">{formatCurrency(tpPremium)}</td>
        </tr>
      )}
      
      {/* Seat Premium if applicable */}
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
      
      {/* RSMT if applicable */}
      {parseFloat(rsmtPremium) > 0 && (
        <>
          <tr>
            <td className="pt-3 fw-bold">RSD, MD and Terrorism</td>
            <td className="text-end fw-bold"></td>
          </tr>
          <tr>
            <td className="ps-4">For Vehicle</td>
            <td className="text-end">{formatCurrency(rsmtBreakdown.vehicle || 0)}</td>
          </tr>
          {(rsmtBreakdown.driver || 0) > 0 && (
            <tr>
              <td className="ps-4">For Driver</td>
              <td className="text-end">{formatCurrency(rsmtBreakdown.driver || 0)}</td>
            </tr>
          )}
          {(rsmtBreakdown.passenger || 0) > 0 && (
            <tr>
              <td className="ps-4">For Passenger</td>
              <td className="text-end">{formatCurrency(rsmtBreakdown.passenger || 0)}</td>
            </tr>
          )}
          <tr>
            <td className="ps-4 fw-bold">Total RSMT Premium</td>
            <td className="text-end fw-bold">{formatCurrency(rsmtPremium)}</td>
          </tr>
        </>
      )}
      
      {/* Towing if applicable */}
      {parseFloat(towingCharge) > 0 && (
        <tr>
          <td className="pt-3 fw-bold">Towing Charge</td>
          <td className="text-end fw-bold">{formatCurrency(towingCharge)}</td>
        </tr>
      )}
      
      {/* Totals */}
      <tr>
        <td className="pt-3 fw-bold">Subtotal</td>
        <td className="text-end fw-bold">{formatCurrency(subtotal)}</td>
      </tr>
      <tr>
        <td>Add: VAT 13%</td>
        <td className="text-end">{formatCurrency(vat)}</td>
      </tr>
      <tr>
        <td>Stamp Duty</td>
        <td className="text-end">{formatCurrency(stampDuty)}</td>
      </tr>
      <tr className="table-warning">
        <td className="fw-bold fs-5">Total Premium Payable</td>
        <td className="text-end fw-bold fs-5">{formatCurrency(totalPremium)}</td>
      </tr>
    </>
  );
};

