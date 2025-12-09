import { electricCarRates } from "../rates/electricCar";
import { BaseCalculator } from "./base/BaseCalculator";


export class ElectricCarCalculator extends BaseCalculator {
  constructor(isGovernment = false) {
    // Electric cars only have private rates
    super(electricCarRates, false);
  }

  calculateOwnDamage({ sumInsured, ageCategory }) {
    let premium = this.rate.od.formula(sumInsured);
    return this.applyAgeLoading(premium, ageCategory);
  }

  calculateThirdParty({ capacity: kw }) {
    return kw <= 20 ? this.rate.tp['<20KW'] : this.rate.tp['>20KW'];
  }
}