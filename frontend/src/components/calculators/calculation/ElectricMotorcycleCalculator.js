// src/components/calculators/calculation/ElectricMotorcycleCalculator.js
import { BaseCalculator } from "./base/BaseCalculator";
import { ElectricMotorcycleRates } from "../rates/electricMotorcycle.js";

export class ElectricMotorcycleCalculator extends BaseCalculator {
  constructor(isGovernment = false) {
    // Electric motorcycles only have private rates, so ignore isGovernment
    super(ElectricMotorcycleRates, false);
    this.isGovernment = false; // Always private
  }

  // Use standard motorcycle age categories (0-5, 5-10, 10+)
  determineAgeCategory(params) {
    const ageOfVehicle = parseInt(params.ageOfVehicle) || 0;
    if (ageOfVehicle > 10) return "10+";
    if (ageOfVehicle > 5) return "5-10";
    return "0-5";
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

  // Wattage-based Third Party calculation (not CC-based)
  calculateThirdParty({ wattage }) {
    let rateKey;
    if (wattage <= 800) {
      rateKey = '<800W';
    } else if (wattage <= 1200) {
      rateKey = '800-1200W';
    } else {
      rateKey = '>1200W';
    }
    
    const premium = this.rate.tp[rateKey];
    return {
      total: premium,
      breakdown: {
        wattageCategory: rateKey,
        basePremium: premium
      }
    };
  }

  // Apply eco-friendly discount (25%) for electric motorcycles
  applySpecialDiscounts(premium, params) {
    let result = premium;
    
    // Direct business discount (2.5%)
    if (params.isDirectDiscount && this.rate.discounts?.direct) {
      result *= (1 - this.rate.discounts.direct);
    }
    
    // Eco-friendly discount (25% for electric vehicles)
    if (params.isEcoFriendly && this.rate.discounts?.ecoFriendly) {
      result *= (1 - this.rate.discounts.ecoFriendly);
    }
    
    return result;
  }


  calculateRSMT(params) {
    const {
      sumInsured,
      isRSMTCoverage = false,
      rsmtCoverageType = 'vehicle'
    } = params;
    const passengerCount = rsmtCoverageType === 'full' ? 1 : 0;
    return super.calculateRSMT({
      sumInsured,
      isRSMTCoverage,
      rsmtCoverageType,
      driverCount: 1, // Always 1 driver for motorcycles
      passengerCount, // 0 or 1 passenger based on coverage type
    });
  }
}