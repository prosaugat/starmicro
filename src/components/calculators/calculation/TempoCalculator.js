import { BaseCalculator } from "./Base/BaseCalculator";
import {TempoRates} from "../Rates/Tempo"
export class TempoCalculator extends BaseCalculator{
  constructor(isGovernment=false){
    super(TempoRates,isGovernment);
  }
 calculateOwnDamage({ sumInsured, ageCategory }) {
  const basePremium = sumInsured * this.rate.od.base;
  const premiumWithAgeLoading = this.applyAgeLoading(basePremium, ageCategory);
  
  return {
    total: premiumWithAgeLoading,
    breakdown: {
      basePremium: basePremium,
      ageLoadingApplied: premiumWithAgeLoading - basePremium,
      ageCategory: ageCategory
    }
  };
}

  calculateThirdParty({ cubicCapacity }) {
    // Determine CC category
    const ccCategory = cubicCapacity <= 350 ? '<350cc' : '>350cc';
    return this.rate.tp[ccCategory];
  }

  calculateSeatPremium({ totalSeats }) {
    // Driver premium (1 driver)
    const driverPremium = 1 * (this.rate.seatPremium.driver || 0);
    // Passenger premium (totalSeats - 1)
    const passengerPremium = (totalSeats - 1) * (this.rate.seatPremium.passenger || 0);
    return driverPremium + passengerPremium;
  }
}