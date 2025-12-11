// calculators/TaxiCalculator.js
import { TaxiRate } from '../Rates/Taxi.js';
import { BaseCalculator } from './Base/BaseCalculator.js';

export class TaxiCalculator extends BaseCalculator {
  constructor(isGovernment = false) {
    super(TaxiRate, isGovernment);
  }

  calculateOwnDamage(params) {
    const { sumInsured, capacity: cc, ageCategory } = params;
    let premium = sumInsured * this.rate.od.base; // ✅ Fixed: was this.rates.taxi...

    if (cc < 1600) {
      premium += this.rate.od.fixedAddition['<1600'];
    } else {
      premium += this.rate.od.fixedAddition['>1600'];
    }

    return this.applyAgeLoading(premium, ageCategory);
  }

  calculateThirdParty(params) {
    const { capacity: cc } = params;
    if (cc < 1000) return this.rate.tp['<1000cc'];
    if (cc <= 1600) return this.rate.tp['1000-1600cc'];
    return this.rate.tp['>1600cc'];
  }
}