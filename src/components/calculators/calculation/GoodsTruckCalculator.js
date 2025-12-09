import { goodsTruckRates } from "../rates/goodsTruck";
import { BaseCalculator } from "./base/BaseCalculator";


export class GoodsTruckCalculator extends BaseCalculator {
  constructor(isGovernment = false) {
    // Goods trucks only have private rates
    super(goodsTruckRates, false);
  }

  calculateOwnDamage({ sumInsured, capacity: tons, ageCategory }) {
    let premium = sumInsured * this.rate.od.base;
    
    // Apply fixed deduction
    const deduction = tons <= 3 ? this.rate.od.fixedDeduction['<3'] : this.rate.od.fixedDeduction['>3'];
    premium -= deduction;
    
    // Add extra ton charge for >3 tons
    if (tons > 3) {
      premium += (tons - 3) * this.rate.od.extraTonCharge;
    }
    
    return this.applyAgeLoading(premium, ageCategory);
  }

  calculateThirdParty({ capacity: tons }) {
    return tons <= 3 ? this.rate.tp['<3'] : this.rate.tp['>3'];
  }
}