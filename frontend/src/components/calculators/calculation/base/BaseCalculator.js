// src/components/calculators/calculation/BaseCalculator.js
import { applyVAT } from "../../../../utils/helper.js";

export class BaseCalculator {
  constructor(rateConfig, isGovernment = false) {
    this.rateConfig = rateConfig;
    this.isGovernment = isGovernment;
    this.rate = isGovernment && rateConfig.government
      ? rateConfig.government
      : rateConfig.private;
  }

  // Must be implemented by child classes
  calculateOwnDamage(params) {
    throw new Error("calculateOwnDamage must be implemented by child class");
  }

  calculateThirdParty(params) {
    throw new Error("calculateThirdParty must be implemented by child class");
  }

  // Default implementations that can be overridden
  calculateRSMT(params) {
    const {
      sumInsured,
      driverCount = 1,
      passengerCount = 0,
      helperCount = 0,
      conductorCount = 0,
      isRSMTCoverage = false,
      rsmtCoverageType = "vehicle",
    } = params;
    if (!isRSMTCoverage) return { total: 0, breakdown: { vehicle: 0 } };

    const rsmtConfig = this.rate.rsmt || {};
    const breakdown = {
      vehicle: 0,
      driver: 0,
      passenger: 0,
      helper: 0,
      conductor: 0,
    };
    // Vehicle RSD
    breakdown.vehicle = sumInsured * (rsmtConfig.vehicleRate || 0.0015);
    // Personal accident covers
    if (["vehicle_driver", "full"].includes(rsmtCoverageType)) {
      breakdown.driver =
        driverCount *
        (rsmtConfig.driverSumInsured || 500000) *
        (rsmtConfig.personalRate || 0.00025);
    }

    if (rsmtCoverageType === "full") {
      breakdown.passenger =
        passengerCount *
        (rsmtConfig.passengerSumInsured || 500000) *
        (rsmtConfig.personalRate || 0.00025);
    }

    if (helperCount > 0) {
      breakdown.helper =
        helperCount *
        (rsmtConfig.helperSumInsured || 500000) *
        (rsmtConfig.personalRate || 0.00025);
    }

    if (conductorCount > 0) {
      breakdown.conductor =
        conductorCount *
        (rsmtConfig.conductorSumInsured || 500000) *
        (rsmtConfig.personalRate || 0.00025);
    }

    const total =
      breakdown.vehicle +
      breakdown.driver +
      breakdown.passenger +
      breakdown.helper +
      breakdown.conductor;


    return {
      total,
      breakdown
    };
  }

  calculateSeatPremium(params) {
    return { total: 0, breakdown: null };
  }

  applyAgeLoading(premium, ageCategory) {
    const loading = this.rate.od?.ageLoading?.[ageCategory] || 0;
    return premium * (1 + loading);
  }

  applyNCDDiscount(premium, ncdYears) {
    if (ncdYears <= 0) return premium;

    const ncdKey = this.getNCDKey(ncdYears);
    const discountRate = this.rate.discounts?.ncd?.[ncdKey] || 0;
    return premium * (1 - discountRate);
  }

  applyVoluntaryExcessDiscount(premium, voluntaryExcess) {
    if (!voluntaryExcess || voluntaryExcess === "0") return premium;

    const excessValue = parseInt(voluntaryExcess);
    const discountRate = this.getVoluntaryExcessDiscountRate(excessValue);
    return premium * (1 - discountRate);
  }

  applySpecialDiscounts(premium, params) {
    return premium; // Default implementation - child classes override if needed
  }

  // Core calculation method - standardized structure
  compute(params) {
    this.validateParams(params);
    const ageCategory = this.determineAgeCategory(params);

    // Calculate base premiums
    const odResult = this.calculateOwnDamage({ ...params, ageCategory });
    const tpResult = this.calculateThirdParty({ ...params, ageCategory });
    // In BaseCalculator.compute() method
    const rsmtResult = this.calculateRSMT({
      sumInsured: params.sumInsured,
      driverCount: params.driverCount || 1,
      passengerCount: params.passengerCount || 0, // This should now be correct
      helperCount: params.helperCount || 0,
      conductorCount: params.conductorCount || 0,
      isRSMTCoverage: params.rsmtCoverage || false,
      rsmtCoverageType: params.rsmtCoverageType || "vehicle",
    });
    const seatResult = this.calculateSeatPremium(params);

    // Apply discounts to OD premium
    // Apply discounts to OD premium
    let odPremium = odResult.total;
    odPremium = this.applyVoluntaryExcessDiscount(odPremium, params.voluntaryExcess);
    odPremium = this.applyNCDDiscount(odPremium, parseInt(params.ncdYears || '0'));
    // Special discounts must directly modify the premium value
    odPremium = this.applySpecialDiscounts(odPremium, params);

    // Apply NCD to TP premium
    const tpPremium = this.applyNCDDiscount(tpResult.total, parseInt(params.ncdYears || '0'));

    // Calculate additional charges
    const towingCharge = params.isTowingRequired ? (this.rate.towingCharge || 200) : 0;

    // Calculate final totals
    return this.buildResult({
      odPremium,
      tpPremium,
      rsmtPremium: rsmtResult.total,
      seatPremium: seatResult.total,
      towingCharge,
      odBreakdown: odResult.breakdown,
      tpBreakdown: tpResult.breakdown,
      rsmtBreakdown: rsmtResult.breakdown,
      seatBreakdown: seatResult.breakdown,
      params,
      ageCategory
    });
  }

  // Helper methods
  getVehicleType() {
    return this.constructor.name.replace("Calculator", "").toLowerCase();
  }

  determineAgeCategory(params) {
    const ageOfVehicle = parseInt(params.ageOfVehicle) || 0;
    // Default age categories - child classes can override
    return ageOfVehicle > 10 ? "10+" : (ageOfVehicle > 5 ? "5-10" : "0-5");
  }

  getNCDKey(ncdYears) {
    const ncdConfig = Object.keys(this.rate.discounts?.ncd || {}).sort((a, b) => {
      const aNum = parseInt(a.replace('+', ''));
      const bNum = parseInt(b.replace('+', ''));
      return bNum - aNum;
    });

    for (const key of ncdConfig) {
      if (key.includes('+')) {
        const threshold = parseInt(key);
        if (ncdYears >= threshold) return key;
      } else if (ncdYears >= parseInt(key)) {
        return key;
      }
    }
    return "0";
  }

  getVoluntaryExcessDiscountRate(excessValue) {
    const tiers = this.rate.discounts?.voluntaryExcess || {};
    const applicableTiers = Object.keys(tiers)
      .map(tier => parseInt(tier))
      .filter(tier => excessValue >= tier)
      .sort((a, b) => b - a);

    return applicableTiers.length > 0 ? tiers[applicableTiers[0]] : 0;
  }

  validateParams(params) {
    if (!params.sumInsured || parseFloat(params.sumInsured) <= 0) {
      throw new Error("Valid sum insured amount is required");
    }
  }

  // src/components/calculators/calculation/BaseCalculator.js
// REPLACE the buildResult method with this enhanced version:

buildResult({
  odPremium,
  tpPremium,
  rsmtPremium,
  seatPremium,
  towingCharge,
  odBreakdown,
  tpBreakdown = {},
  rsmtBreakdown = {},
  seatBreakdown = null,
  params,
  ageCategory
}) {
  const subtotal = odPremium + tpPremium + rsmtPremium + seatPremium + towingCharge;
  const vat = applyVAT(subtotal);
  const stampDuty = 20;
  const totalPremium = subtotal + vat + stampDuty;

  // Get original premium before ANY discounts (after age loading)
  const odPremiumBeforeDiscounts = odBreakdown?.premiumWithAgeLoading || odPremium;
  
  // Calculate intermediate discount amounts
  const voluntaryExcessRate = this.getVoluntaryExcessDiscountRate(parseInt(params.voluntaryExcess || '0'));
  const voluntaryExcessAmount = odPremiumBeforeDiscounts * voluntaryExcessRate;
  const afterVoluntaryExcess = odPremiumBeforeDiscounts - voluntaryExcessAmount;
  
  const ncdRate = this.rate.discounts?.ncd?.[this.getNCDKey(parseInt(params.ncdYears || '0'))] || 0;
  const ncdAmount = afterVoluntaryExcess * ncdRate;
  const afterNCD = afterVoluntaryExcess - ncdAmount;
  
  // Special discounts (Direct, Eco-Friendly, Private Rent, Own Goods Carrying)
  let afterSpecialDiscounts = afterNCD;
  let specialDiscountAmount = 0;
  
  // Calculate special discount amount by reconstructing the logic
  if (!this.isGovernment) {
    let specialRate = 0;
    
    // Direct discount
    if (params.isDirectDiscount && this.rate.discounts?.direct) {
      specialRate += this.rate.discounts.direct;
    }
    
    // Eco-friendly discount
    if (params.isEcoFriendly && this.rate.discounts?.ecoFriendly) {
      specialRate += this.rate.discounts.ecoFriendly;
    }
    
    // Private rent discount
    if (params.isPrivateRent && this.rate.discounts?.privateRent) {
      specialRate += this.rate.discounts.privateRent;
    }
    
    // Own goods carrying discount
    if (params.isOwnGoodsCarrying && this.rate.discounts?.ownGoodsCarrying) {
      specialRate += this.rate.discounts.ownGoodsCarrying;
    }
    
    specialDiscountAmount = afterNCD * specialRate;
    afterSpecialDiscounts = afterNCD - specialDiscountAmount;
  }

  const tpPremiumBeforeNCD = tpBreakdown?.basePremium || tpPremium / (1 - ncdRate);

  return {
    odPremium: odPremium.toFixed(2),
    odPremiumBeforeDiscounts: odPremiumBeforeDiscounts.toFixed(2),
    tpPremiumBeforeNCD: tpPremiumBeforeNCD.toFixed(2),
    tpPremium: tpPremium.toFixed(2),
    rsmtPremium: rsmtPremium.toFixed(2),
    rsmtBreakdown,
    towingCharge: towingCharge.toFixed(2),
    seatPremium: seatPremium.toFixed(2),
    seatBreakdown,
    subtotal: subtotal.toFixed(2),
    vat: vat.toFixed(2),
    stampDuty: stampDuty.toFixed(2),
    totalPremium: totalPremium.toFixed(2),
    odBreakdown,
    
    // EXACT DISCOUNT AMOUNTS FOR UI DISPLAY
    discountBreakdown: {
      voluntaryExcessAmount: voluntaryExcessAmount.toFixed(2),
      afterVoluntaryExcess: afterVoluntaryExcess.toFixed(2),
      ncdAmount: ncdAmount.toFixed(2),
      afterNCD: afterNCD.toFixed(2),
      specialDiscountAmount: specialDiscountAmount.toFixed(2),
      afterSpecialDiscounts: afterSpecialDiscounts.toFixed(2),
      finalOD: odPremium.toFixed(2)
    },
    
    // Keep existing breakdown for compatibility
    breakdown: {
      ageCategory,
      ageLoading: this.rate.od?.ageLoading?.[ageCategory] || 0,
      voluntaryExcessDiscount: voluntaryExcessRate,
      ncdDiscount: ncdRate,
      ncdYears: params.ncdYears || '0',
      isDirectDiscount: params.isDirectDiscount || false,
      isPrivateRent: params.isPrivateRent || false,
      isEcoFriendly: params.isEcoFriendly || false,
      isOwnGoodsCarrying: params.isOwnGoodsCarrying || false,
      isGovernment: this.isGovernment,
      vehicleType: this.getVehicleType()
    },
    formData: params
  };
}
}