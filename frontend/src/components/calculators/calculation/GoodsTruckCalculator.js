// src/components/calculators/calculation/GoodsTruckCalculator.js
import { BaseCalculator } from "./base/BaseCalculator";
import { GoodsTruckRates } from "../rates/goodsTruck.js";

export class GoodsTruckCalculator extends BaseCalculator {
  constructor(isGovernment = false) {
    super(GoodsTruckRates, isGovernment);
  }

  determineAgeCategory(params) {
    const ageOfVehicle = parseInt(params.ageOfVehicle) || 0;
    if (ageOfVehicle > 10) return "10+";
    if (ageOfVehicle > 5) return "5-10";
    return "0-5";
  }

  calculateOwnDamage({ sumInsured, goodsCarryingCapacity, ageCategory }) {
    // Calculate base premium (1.25% or 0.75% based on government/private)
    let basePremium = sumInsured * this.rate.od.base;
    
    // Calculate extra loading charge for capacity above 3 tons
    let extraLoadingCharge = 0;
    if (goodsCarryingCapacity > 3) {
      const extraTons = Math.max(0, goodsCarryingCapacity - 3);
      extraLoadingCharge = extraTons * this.rate.od.extraLoadingCharge;
    }
    
    // Apply extra loading charge
    let premiumAfterExtraLoading = basePremium + extraLoadingCharge;
    
    // Apply fixed deduction based on capacity
    const fixedDeduction = goodsCarryingCapacity <= 3 
      ? this.rate.od.fixedDeduction['<3ton'] 
      : this.rate.od.fixedDeduction['>3ton'];
    
    let premiumAfterDeduction = premiumAfterExtraLoading - fixedDeduction;
    
    // Apply age loading if applicable
    let premiumWithAgeLoading = this.applyAgeLoading(premiumAfterDeduction, ageCategory);
    
    return {
      total: Math.max(premiumWithAgeLoading, 0),
      breakdown: {
        basePremium,
        extraLoadingCharge,
        fixedDeduction,
        premiumAfterExtraLoading,
        premiumAfterDeduction,
        ageCategory,
        premiumWithAgeLoading
      }
    };
  }

  calculateThirdParty({ goodsCarryingCapacity, trailorSumInsured = 0 }) {
    // Determine TP category and premium
    let tpCategory;
    let tpPremium = 0;
    
    if (this.isGovernment) {
      tpCategory = goodsCarryingCapacity <= 3 ? '<3ton' : '>3ton';
      tpPremium = this.rate.tp[tpCategory];
    } else {
      tpCategory = goodsCarryingCapacity <= 3 ? '<3ton' : '>3ton';
      tpPremium = this.rate.tp[tpCategory];
    }
    
    // Calculate trailor TP premium if applicable
    let trailorTppremium = 0;
    if (trailorSumInsured > 0) {
      trailorTppremium = this.rate.tp.trailor || 1000; // Default to 1000 if not configured
    }
    
    const totalPremium = tpPremium + trailorTppremium;
    
    return {
      total: totalPremium,
      breakdown: {
        tpCategory,
        basePremium: tpPremium,
        trailorPremium: trailorTppremium
      }
    };
  }

 calculateSeatPremium(params) {
    const { totalSeats: seats = 0 } = params;
    const driverPremium = 1 * this.rate.seatPremium.driver;
    const passengerCount = Math.max(0, seats - 1);
    const passengerPremium = passengerCount * this.rate.seatPremium.passenger;
    
    return {
      total: driverPremium + passengerPremium,
      breakdown: {
        driver: driverPremium,
        passenger: passengerPremium,
        passengerCount,
        total: driverPremium + passengerPremium
      }
    };
  }

  applySpecialDiscounts(premium, params) {
    let result = premium;
    
    // Direct business discount (private vehicles only)
    if (!this.isGovernment && params.isDirectDiscount && this.rate.discounts?.direct) {
      result *= (1 - this.rate.discounts.direct);
    }
    
    // Own goods carrying discount (private vehicles only)
    if (!this.isGovernment && params.isOwnGoodsCarrying && this.rate.discounts?.ownGoodsCarrying) {
      result *= (1 - this.rate.discounts.ownGoodsCarrying);
    }
    
    return result;
  }
}