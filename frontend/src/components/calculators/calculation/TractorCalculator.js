import { tractorRates } from "../rates/tractor.js";
import { BaseCalculator } from "./base/BaseCalculator.js";

export class TractorCalculator extends BaseCalculator{
    constructor(isGovernment = false) {
        super(tractorRates, isGovernment);
    }
    calculateOwnDamage(params) {
    const { sumInsured, capacity: hp, ageCategory, trailerSumInsured = 0 } = params;
    
    // Tractor OD
    let tractorPremium = sumInsured * this.rate.od.tractor.base;
    
    // Trailer OD
    let trailerPremium = 0;
    if (trailerSumInsured > 0) {
      trailerPremium = trailerSumInsured * this.rate.od.trailer.base - this.rate.od.trailer.fixedDeduction;
    }
    
    // Combine and apply age loading
    const totalPremium = tractorPremium + trailerPremium;
    return this.applyAgeLoading(totalPremium, ageCategory);
  }

  calculateThirdParty(params) {
    const { capacity: hp, trailerSumInsured = 0 } = params;
    
    // Get tractor TP based on HP
    let tractorTP = 0;
    if (hp < 15) {
      tractorTP = this.rate.tp.tractor['<15hp'];
    } else if (hp <= 20) {
      tractorTP = this.rate.tp.tractor['15-20hp'];
    } else {
      tractorTP = this.rate.tp.tractor['>20hp'];
    }
    
    // Add trailer TP if applicable
    const trailerTP = trailerSumInsured > 0 ? this.rate.tp.trailer : 0;
    
    return tractorTP + trailerTP;
  }
} 