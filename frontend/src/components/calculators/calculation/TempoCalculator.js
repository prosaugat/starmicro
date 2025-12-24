
import { TempoRates } from "../rates/tempo.js";
import { BaseCalculator } from "./base/BaseCalculator.js";

export class TempoCalculator extends BaseCalculator {
  constructor(isGovernment = false) {
    super(TempoRates, isGovernment);
  }

  calculateOwnDamage({ sumInsured, ageCategory }) {
    const basePremium = sumInsured * this.rate.od.base;
    const premiumWithAgeLoading = this.applyAgeLoading(basePremium, ageCategory);
    
    return {
      total: premiumWithAgeLoading,
      breakdown: {
        basePremium,
        ageLoadingApplied: premiumWithAgeLoading - basePremium,
        ageCategory
      }
    };
  }

  calculateThirdParty({ cubicCapacity }) {
    const ccCategory = cubicCapacity <= 350 ? '<350cc' : '>350cc';
    const premium = this.rate.tp[ccCategory];
    
    return {
      total: premium,
      breakdown: {
        ccCategory,
        basePremium: premium
      }
    };
  }

  calculateSeatPremium({ totalSeats = 5 }) {
    const driverRate = this.rate.seatPremium?.driver || 0;
    const passengerRate = this.rate.seatPremium?.passenger || 0;
    
    const driverPremium = 1 * driverRate;
    const passengerCount = Math.max(0, totalSeats - 1);
    const passengerPremium = passengerCount * passengerRate;
    const total = driverPremium + passengerPremium;
    
    return {
      total,
      breakdown: {
        driver: driverPremium,
        passenger: passengerPremium,
        passengerCount,
        total
      }
    };
  }

  applySpecialDiscounts(premium, params) {
    let result = premium;
    
    // Private rent discount
    if (!this.isGovernment && params.isPrivateRent && this.rate.discounts?.privateRent) {
      result *= (1 - this.rate.discounts.privateRent);
    }
    
    // Direct business discount
    if (!this.isGovernment && params.isDirectDiscount && this.rate.discounts?.direct) {
      result *= (1 - this.rate.discounts.direct);
    }
    
    return result;
  }
}