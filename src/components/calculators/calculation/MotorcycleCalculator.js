import { MotorcycleRates } from "../Rates/Motorcycle";
import { BaseCalculator } from "./Base/BaseCalculator";


export class MotorcycleCalculator extends BaseCalculator {
  constructor(isGovernment = false) {
    super(MotorcycleRates, isGovernment);
  }
 calculateOwnDamage({ sumInsured, ageCategory }) {
    let premium = sumInsured * this.rate.od.base;
    return this.applyAgeLoading(premium, ageCategory);
  }

  calculateThirdParty({ cubicCapacity }) {
   if (this.isGovernment) {
      return cubicCapacity <= 150 ? this.rate.tp['<150cc'] : this.rate.tp['>150cc'];
    } else {
      if (cubicCapacity <= 150) return this.rate.tp['<150cc'];
      if (cubicCapacity <= 250) return this.rate.tp['150-250cc'];
      return this.rate.tp['>250cc'];
    }
  }
}