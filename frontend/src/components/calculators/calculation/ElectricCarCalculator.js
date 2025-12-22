// src/components/calculators/calculation/ElectricCarCalculator.js
import { BaseCalculator } from "./base/BaseCalculator";
import { ElectricCarRates } from "../rates/ElectricCar.js";

export class ElectricCarCalculator extends BaseCalculator {
  constructor(isGovernment = false) {
    // Electric cars only have private rates, so ignore isGovernment parameter
    super(ElectricCarRates, false);
    this.isGovernment = false; // Always private - no government option
  }

  // Private cars use different age categories (0-10 and 10+)
  determineAgeCategory(params) {
    const ageOfVehicle = parseInt(params.ageOfVehicle) || 0;
    return ageOfVehicle > 10 ? "10+" : "0-10";
  }

  calculateOwnDamage({ sumInsured, kilowatt, ageCategory }) {
    // Determine kW category
    let kwCategory;
    if (kilowatt < 20) {
      kwCategory = '<20kw';
    } else {
      kwCategory = '>20kw';
    }

    const slabRates = this.rate.od.slabRates;
    const above20LakhRate = this.rate.od.above20LakhRate;
    const kwDiscounts = this.rate.od.kwDiscounts;

    // Calculate premium for first 20 lakh
    const first20Lakh = Math.min(sumInsured, 2000000);
    const remainingSumInsured = Math.max(0, sumInsured - 2000000);
    
    let basePremium = first20Lakh * slabRates[kwCategory];
    let above20LakhPremium = 0;
    
    // Add premium for amount above 20 lakh
    if (remainingSumInsured > 0) {
      above20LakhPremium = remainingSumInsured * above20LakhRate;
      basePremium += above20LakhPremium;
    }
    
    const kwDiscount = kwDiscounts[kwCategory];
    let premiumAfterKWDiscount = basePremium - kwDiscount;
    
    // Apply age loading if applicable
    let premiumAfterAgeLoading = premiumAfterKWDiscount;
    if (ageCategory === '10+') {
      premiumAfterAgeLoading = this.applyAgeLoading(premiumAfterKWDiscount, ageCategory);
    }
    
    return {
      total: Math.max(premiumAfterAgeLoading, 0),
      breakdown: {
        kwCategory,
        first20Lakh,
        remainingSumInsured,
        baseRates: {
          below20Lakh: slabRates[kwCategory],
          above20Lakh: above20LakhRate
        },
        basePremium,
        above20LakhPremium,
        kwDiscount,
        premiumAfterKWDiscount,
        hasAgeLoading: ageCategory === '10+',
        premiumAfterAgeLoading
      }
    };
  }

  calculateThirdParty({ kilowatt }) {
    const premium = kilowatt < 20 ? this.rate.tp['<20kw'] : this.rate.tp['>20kw'];
    return {
      total: premium,
      breakdown: {
        kwCategory: kilowatt < 20 ? '<20kw' : '>20kw',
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
      total: total,
      breakdown: {
        driver: driverPremium,
        passenger: passengerPremium,
        passengerCount,
        total: total
      }
    };
  }

  // Apply direct discount only (no eco-friendly discount, no government rates)
  applySpecialDiscounts(premium, params) {
    let result = premium;
    
    // Direct business discount (always available since electric cars are always private)
    if (params.isDirectDiscount && this.rate.discounts?.direct) {
      result *= (1 - this.rate.discounts.direct);
    }
    
    return result;
  }
}