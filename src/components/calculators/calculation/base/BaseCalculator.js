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

    // const vehicleRsmt = sumInsured * (rsmtConfig.vehicleRate || 0.0015);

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
    const rsmtResult = this.calculateRSMT({
      sumInsured: params.sumInsured,
      driverCount: params.driverCount || 1,
      passengerCount: params.passengerCount || 
      (['private_car','tempo','passenger_bus'].includes(this.getVehicleType())?
      Math.max(0,(params.totalSeats || 1)-1):0),
      helperCount: params.helperCount || 0,
      conductorCount: params.conductorCount || 0,
      isRSMTCoverage: params.rsmtCoverage || false,
      rsmtCoverageType: params.rsmtCoverageType || "vehicle",
    });
    const seatResult = this.calculateSeatPremium(params);

    // Apply discounts to OD premium
    let odPremium = odResult.total;
    odPremium = this.applyVoluntaryExcessDiscount(odPremium, params.voluntaryExcess);
    odPremium = this.applySpecialDiscounts(odPremium, params);
    odPremium = this.applyNCDDiscount(odPremium, parseInt(params.ncdYears || '0'));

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

    // Calculate discount/loss amounts for UI display
    const odPremiumBeforeDiscounts = odBreakdown?.basePremium || odPremium;
    const voluntaryExcessDiscount = this.getVoluntaryExcessDiscountRate(parseInt(params.voluntaryExcess || '0'));
    const ncdDiscount = this.rate.discounts?.ncd?.[this.getNCDKey(parseInt(params.ncdYears || '0'))] || 0;
    const tpPremiumBeforeNCD = tpBreakdown?.basePremium || tpPremium / (1 - ncdDiscount);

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
      breakdown: {
        ageCategory,
        ageLoading: this.rate.od?.ageLoading?.[ageCategory] || 0,
        voluntaryExcessDiscount,
        ncdDiscount,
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