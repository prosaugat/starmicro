import { BaseCalculator } from "./base/BaseCalculator";
import { PrivateCarRates } from "../rates/PrivateCar.js";

export class PrivateCarCalculator extends BaseCalculator {
  constructor(isGovernment = false) {
    super(PrivateCarRates, isGovernment);
  }

  determineAgeCategory(params) {
    const ageOfVehicle = parseInt(params.ageOfVehicle) || 0;
    return ageOfVehicle > 10 ? "10+" : "0-10"; // Private cars use different age categories
  }

  calculateOwnDamage({ sumInsured, cubicCapacity, ageCategory }) {
    const ccCategory = this.getCCCategory(cubicCapacity);
    const { basePremium, ccDiscount, above20LakhPremium } = this.calculateBasePremium(sumInsured, ccCategory);
    
    let premiumAfterCCDiscount = basePremium - ccDiscount;
    let hasAgeLoading = false;
    
    // Apply age loading if applicable
    if (ageCategory === '10+') {
      premiumAfterCCDiscount = this.applyAgeLoading(premiumAfterCCDiscount, ageCategory);
      hasAgeLoading = true;
    }
    
    return {
      total: Math.max(premiumAfterCCDiscount, 0),
      breakdown: {
        ccCategory,
        basePremium,
        ccDiscount,
        above20LakhPremium,
        hasAgeLoading,
        premiumAfterCCDiscount
      }
    };
  }

  calculateThirdParty({ cubicCapacity }) {
    const ccCategory = this.getCCCategory(cubicCapacity);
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
    
    // Direct business discount
    if (!this.isGovernment && params.isDirectDiscount && this.rate.discounts?.direct) {
      result *= (1 - this.rate.discounts.direct);
    }
    
    return result;
  }

  // Helper methods
  getCCCategory(cubicCapacity) {
    if (cubicCapacity < 1000) return '<1000cc';
    if (cubicCapacity <= 1600) return '1000-1600cc';
    return '>1600cc';
  }

  calculateBasePremium(sumInsured, ccCategory) {
    const slabRates = this.rate.od.slabRates;
    const above20LakhRate = this.rate.od.above20LakhRate;
    const ccDiscounts = this.rate.od.ccDiscounts;
    
    // Calculate premium for first 20 lakh
    const first20Lakh = Math.min(sumInsured, 2000000);
    const remainingSumInsured = Math.max(0, sumInsured - 2000000);
    
    let basePremium = first20Lakh * slabRates[ccCategory];
    let above20LakhPremium = 0;
    
    // Add premium for amount above 20 lakh
    if (remainingSumInsured > 0) {
      above20LakhPremium = remainingSumInsured * above20LakhRate;
      basePremium += above20LakhPremium;
    }
    
    const ccDiscount = ccDiscounts[ccCategory] || 0;
    
    return { basePremium, ccDiscount, above20LakhPremium };
  }
}