// src/components/calculators/PrivateCarCalculator.js

import { PrivateCarRates } from "../Rates/PrivateCar";
import { BaseCalculator } from "./Base/BaseCalculator";


export class PrivateCarCalculator extends BaseCalculator {
  constructor(isGovernment = false) {
    super(PrivateCarRates, isGovernment);
  }

  calculateOwnDamage({ sumInsured, cubicCapacity, ageCategory }) {
    // Determine CC category
    let ccCategory;
    if (cubicCapacity < 1000) {
      ccCategory = '<1000cc';
    } else if (cubicCapacity <= 1600) {
      ccCategory = '1000-1600cc';
    } else {
      ccCategory = '>1600cc';
    }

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
    
    const ccDiscount = ccDiscounts[ccCategory];
    let premiumAfterCCDiscount = basePremium - ccDiscount;
    
    // Apply age loading if applicable
    let premiumAfterAgeLoading = premiumAfterCCDiscount;
    if (ageCategory === '10+') {
      premiumAfterAgeLoading = this.applyAgeLoading(premiumAfterCCDiscount, ageCategory);
    }
    
    return {
      total: Math.max(premiumAfterAgeLoading, 0),
      breakdown: {
        ccCategory,
        first20Lakh,
        remainingSumInsured,
        baseRates: {
          below20Lakh: slabRates[ccCategory],
          above20Lakh: above20LakhRate
        },
        basePremium,
        above20LakhPremium,
        ccDiscount,
        premiumAfterCCDiscount,
        hasAgeLoading: ageCategory === '10+',
        premiumAfterAgeLoading
      }
    };
  }

  calculateThirdParty({ cubicCapacity }) {
    let ccCategory;
    if (cubicCapacity < 1000) {
      ccCategory = '<1000cc';
    } else if (cubicCapacity <= 1600) {
      ccCategory = '1000-1600cc';
    } else {
      ccCategory = '>1600cc';
    }
    return this.rate.tp[ccCategory];
  }

  calculateSeatPremium({ totalSeats }) {
    const driverPremium = 1 * (this.rate.seatPremium.driver || 0);
    const passengerPremium = (totalSeats - 1) * (this.rate.seatPremium.passenger || 0);
    return driverPremium + passengerPremium;
  }
}