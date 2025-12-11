import { passengerBusRates } from "../Rates/PassengerBus";
import { BaseCalculator } from "./Base/BaseCalculator";

export class PassengerBusCalculator extends BaseCalculator {
  constructor(isGovernment = false) {
    super(passengerBusRates, isGovernment);
  }

  calculateOwnDamage(params) {
    const { sumInsured, capacity: seats, ageCategory } = params;
    
    // Base calculation
    let premium = sumInsured * this.rate.od.base;
    
    // Apply fixed deduction based on seat capacity
    if (seats <= 18) {
      premium -= this.rate.od.fixedDeduction['<18'];
    } else {
      premium -= this.rate.od.fixedDeduction['>18'];
    }
    
    return this.applyAgeLoading(premium, ageCategory);
  }

  calculateThirdParty(params) {
    const { capacity: seats } = params;
    
    if (this.isGovernment) {
      return seats <= 20 ? this.rate.tp['<20'] : this.rate.tp['>20'];
    } else {
      if (seats < 14) return this.rate.tp['<14'];
      if (seats <= 18) return this.rate.tp['15-18'];
      if (seats <= 35) return this.rate.tp['19-35'];
      return this.rate.tp['>35'];
    }
  }
}