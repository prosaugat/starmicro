import { tempoRates } from "../Rates/Tempo";
import { BaseCalculator } from "./Base/BaseCalculator";

export class TempoCalculator extends BaseCalculator {
  constructor(isGovernment = false) {
    super(tempoRates, isGovernment);
  }

  calculateOwnDamage({ sumInsured, ageCategory }) {
    let premium = sumInsured * this.rate.od.base;
    // No fixed deduction for tempo
    return this.applyAgeLoading(premium, ageCategory);
  }

  calculateThirdParty({ capacity: cc }) {
    return cc <= 350 ? this.rate.tp['<350cc'] : this.rate.tp['>350cc'];
  }
}