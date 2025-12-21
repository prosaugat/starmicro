// src/components/calculators/calculation/TaxiCalculator.js
import { BaseCalculator } from "./Base/BaseCalculator";
import { TaxiRates } from "../Rates/Taxi";

export class TaxiCalculator extends BaseCalculator {
  constructor(isGovernment = false) {
    super(TaxiRates, isGovernment);
  }

  determineAgeCategory(params) {
    const ageOfVehicle = parseInt(params.ageOfVehicle) || 0;
    return ageOfVehicle > 10 ? "10+" : "0-10";
  }

 calculateOwnDamage(params) {
  const{
    sumInsured,cubicCapacity,ageCategory
  }=params
  // 1️⃣ Base premium: 2% of Sum Insured
  const basePremium = sumInsured * this.rate.od.base;

  // 2️⃣ CC category (string)
  const ccCategory = this.getCCCategory(cubicCapacity);

  // 3️⃣ Fixed addition based on CC category
  const fixedAddition = this.rate.od.fixedAddition[ccCategory] || 0;

  // 4️⃣ Add fixed addition to base premium
  let premiumAfterAddition = basePremium + fixedAddition;

  // 5️⃣ Apply age loading if vehicle age > 10
  if (ageCategory === "10+") {
    premiumAfterAddition = this.applyAgeLoading(
      premiumAfterAddition,
      ageCategory
    );
  }

  return {
    total: Math.max(premiumAfterAddition, 0),
    breakdown: {
      ccCategory,
      basePremium,
      fixedAddition,
      premiumAfterAddition
    }
  };
}


  calculateThirdParty({ cubicCapacity }) {
  const ccCategory = this.getCCCategory(cubicCapacity);
  const premium = this.rate.tp[ccCategory] || 0;

  return {
    total: premium,
    breakdown: {
      ccCategory,
      basePremium: premium
    }
  };
}


  // ✅ CORRECT METHOD NAME for seat premium
  calculateSeatPremium({ totalSeats = 5 }) {
    const driverRate = this.rate.seatPremium?.driver || 0;
    const passengerRate = this.rate.seatPremium?.passenger || 0;
    
    const driverPremium = 1 * driverRate;
    const passengerCount = Math.max(0, totalSeats - 1);
    const passengerPremium = passengerCount * passengerRate;
    const total = driverPremium + passengerPremium;
    
    return {
      total: total, // ✅ Return a number, not an object with 'total' property
      breakdown: {
        driver: driverPremium,
        passenger: passengerPremium,
        passengerCount,
        total: total
      }
    };
  }

  applySpecialDiscounts(premium, params) {
    let result = premium;
    if (params.isDirectDiscount && this.rate.discounts?.direct) {
      result *= (1 - this.rate.discounts.direct);
    }
    return result;
  }

  getCCCategory(cubicCapacity) {
    if (cubicCapacity < 1000) return '<1000cc';
    if (cubicCapacity <= 1600) return '1000-1600cc';
    return '>1600cc';
  }
}