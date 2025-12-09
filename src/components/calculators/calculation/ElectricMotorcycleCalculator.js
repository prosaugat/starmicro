import { BaseCalculator } from "./base/BaseCalculator";

export class ElectricMotorcycleCalculator extends BaseCalculator {
  constructor(isGovernment = false) {
    super(ElectricMotorcycleRates, false);
  }
  calculateOwnDamage(params) {
    const{ sumInsured, ageCategory } = params;
    let premium=sumInsured * this.od.formula(sumInsured);
    premium=this.applyAgeLoading(premium, ageCategory);
   
  }
  calculateThirdParty(params) {
    const{capacity:wattage} = params;
     if (wattage < 800) return this.rate.tp['<800W'];
    if (wattage <= 1200) return this.rate.tp['800-1200W'];
    return this.rate.tp['>1200W']
  }
}