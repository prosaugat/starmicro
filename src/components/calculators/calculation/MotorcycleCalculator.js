import { BaseCalculator } from "./Base/BaseCalculator";
import { MotorcycleRates } from "../Rates/Motorcycle";

export class MotorcycleCalculator extends BaseCalculator {
  constructor(isGovernment = false) {
    super(MotorcycleRates, isGovernment);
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
    let rateKey;
    if (this.isGovernment) {
      rateKey = cubicCapacity <= 150 ? '<150cc' : '>150cc';
    } else {
      if (cubicCapacity <= 150) rateKey = '<150cc';
      else if (cubicCapacity <= 250) rateKey = '150-250cc';
      else rateKey = '>250cc';
    }
    
    const premium = this.rate.tp[rateKey];
    
    return {
      total: premium,
      breakdown: {
        ccCategory: rateKey,
        basePremium: premium
      }
    };
  }
  
  applySpecialDiscounts(premium, params) {
    let result = premium;
    
    // Direct business discount for motorcycles
    if (!this.isGovernment && params.isDirectDiscount && this.rate.discounts?.direct) {
      result *= (1 - this.rate.discounts.direct);
    }
    
    return result;
  }

  //  calculateRSMT(params) {
  //   const {
  //     sumInsured,
  //     isRSMTCoverage = false,
  //     rsmtCoverageType = "vehicle",
  //     // Motorcycles always have 1 driver
  //     // Passenger count is derived from coverage type
  //     passengerCount = rsmtCoverageType === "full" ? 1 : 0
  //   } = params;

  //   // Call base implementation with motorcycle-specific parameters
  //   return super.calculateRSMT({
  //     ...params,
  //     driverCount: 1,          // Always 1 driver for motorcycles
  //     passengerCount,          // 0 or 1 passenger based on coverage type
  //     helperCount: 0,          // No helpers on motorcycles
  //     conductorCount: 0,       // No conductors on motorcycles
  //     isRSMTCoverage,
  //     rsmtCoverageType
  //   });
  // }
  // Add this method to handle motorcycle-specific RSMT calculations
calculateRSMT(params) {
  const {
    sumInsured,
    isRSMTCoverage = false,
    rsmtCoverageType = "vehicle"
  } = params;

  // For motorcycles, we always have 1 driver
  // For passenger count, motorcycles can only have 1 passenger at most
  const passengerCount = rsmtCoverageType === "full" ? 1 : 0;
  
  return super.calculateRSMT({
    sumInsured,
    isRSMTCoverage,
    rsmtCoverageType,
    driverCount: 1, // Always 1 driver for motorcycles
    passengerCount, // 0 or 1 passenger based on coverage type
    helperCount: 0, // No helpers on motorcycles
    conductorCount: 0, // No conductors on motorcycles
  });
}
}