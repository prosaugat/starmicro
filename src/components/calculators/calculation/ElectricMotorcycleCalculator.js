
import { BaseCalculator } from "./Base/BaseCalculator";
import { ElectricMotorcycleRates } from "../Rates/electricMotorcycle.js";


export class ElectricMotorcycleCalculator extends BaseCalculator {
  constructor(isGovernment = false) {
    super(ElectricMotorcycleRates, isGovernment);
  }

  calculateOwnDamage(params) {
    const { sumInsured, ageCategory } = params;

    //  Basic premium = Sum Insured × 1.5%
    let premium = sumInsured * this.rate.od.base;

    // Apply age loading (already handled in BaseCalculator's applyAgeLoading)
    const loadingRate = this.rate.od.ageLoading[ageCategory] || 0;
    const ageLoadingAmount = premium * loadingRate;
    premium += ageLoadingAmount;

    // Return premium with age loading applied
    return {
      total: premium,
      breakdown: {
        basic: sumInsured * this.rate.od.base,
        ageLoading: ageLoadingAmount,
        ageCategory: ageCategory,
      },
    };
  }

  calculateThirdParty(params) {
    const { wattage } = params;

    // Determine wattage category
    let category;
    if (wattage < 800) {
      category = "<800W";
    } else if (wattage <= 1200) {
      category = "800-1200W";
    } else {
      category = ">1200W";
    }

    // Return fixed TP premium based on category
    return this.rate.tp[category];
  }

  applyAgeLoading(premium, ageCategory) {
    const loadingRate = this.rate.od.ageLoading[ageCategory] || 0;
    return premium * (1 + loadingRate);
  }

  getVehicleType() {
    return "electricmotorcycle";
  }

  // Calculate seat premium (not applicable for motorcycles in Excel)
  calculateSeatPremium() {
    return 0;
  }

  //  Apply eco-friendly discount (specific to electric motorcycles)

  applySpecialDiscounts(odPremium, params) {
    let premium = odPremium;

    // Apply direct discount if applicable
    if (params.isDirectDiscount && this.rate.discounts?.direct) {
      premium *= 1 - this.rate.discounts.direct;
    }

    // Apply eco-friendly discount if applicable (25% discount for electric)
    if (params.isEcoFriendly && this.rate.discounts?.ecoFriendly) {
      premium *= 1 - this.rate.discounts.ecoFriendly;
    }

    return premium;
  }

  // Calculate total premium with detailed breakdown
  compute(params) {
    // Extract parameters with defaults
    const {
      sumInsured = 0,
      ageOfVehicle = 0,
      wattage = 0,
      voluntaryExcess = "0",
      ncdYears = "0",
      isDirectDiscount = false,
      isEcoFriendly = true, // Always true for electric motorcycle
      driverCount = 1,
      passengerCount = 0, // Motorcycle passenger count
      rsmtCoverage = false,
      rsmtCoverageType = "vehicle",
    } = params;

    // Determine age category based on Excel sheet
    let ageCategory;
    if (ageOfVehicle <= 5) {
      ageCategory = "0-5";
    } else if (ageOfVehicle <= 10) {
      ageCategory = "5-10";
    } else {
      ageCategory = "10+";
    }

    // Calculate Own Damage Premium
    const odResult = this.calculateOwnDamage({
      sumInsured,
      ageCategory,
      wattage,
    });

    let odPremium = odResult.total;
    const odBreakdown = odResult.breakdown;
    const odPremiumBeforeDiscounts = odPremium;

    // Apply voluntary excess discount
    odPremium = this.applyVoluntaryExcessDiscount(odPremium, voluntaryExcess);

    // Apply NCD discount
    odPremium = this.applyNCDDiscount(odPremium, parseInt(ncdYears));

    // Apply special discounts (eco-friendly and direct)
    odPremium = this.applySpecialDiscounts(odPremium, {
      isDirectDiscount,
      isEcoFriendly: true, // Always apply eco-friendly for electric motorcycle
    });

    // Calculate Third Party Premium
    const tpPremiumBeforeNCD = this.calculateThirdParty({ wattage });
    const tpPremium = this.applyNCDDiscount(
      tpPremiumBeforeNCD,
      parseInt(ncdYears)
    );

    // Calculate RSMT (RSD, MD, Terrorism)
    const rsmtResult = this.calculateRSMT({
      sumInsured,
      driverCount,
      passengerCount,
      isRSMTCoverage: rsmtCoverage,
      rsmtCoverageType: rsmtCoverageType,
    });
    const rsmtPremium = rsmtResult.total;

    // Seat premium (0 for motorcycles)
    const seatPremium = 0;

    // Calculate totals
    const subtotal =
      odPremium + tpPremium + rsmtPremium + seatPremium;
    const vat = subtotal * 0.13; // 13% VAT
    const stampDuty = this.rate.discounts?.stampDuty || 20;
    const totalPremium = subtotal + vat + stampDuty;

    // Return detailed breakdown matching Excel structure
    return {
      // Premium components
      odPremium: odPremium.toFixed(2),
      odPremiumBeforeDiscounts: odPremiumBeforeDiscounts.toFixed(2),
      tpPremiumBeforeNCD: tpPremiumBeforeNCD.toFixed(2),
      tpPremium: tpPremium.toFixed(2),
      rsmtPremium: rsmtPremium.toFixed(2),
      seatPremium: seatPremium.toFixed(2),

      // Breakdowns
      odBreakdown: odBreakdown,
      rsmtBreakdown: rsmtResult.breakdown,

      // Totals
      subtotal: subtotal.toFixed(2),
      vat: vat.toFixed(2),
      stampDuty: stampDuty.toFixed(2),
      totalPremium: totalPremium.toFixed(2),

      // Additional information
      breakdown: {
        baseRate: this.rate.od.base,
        ageCategory,
        ageLoading: this.rate.od.ageLoading[ageCategory] || 0,
        wattageCategory: this.getWattageCategory(wattage),
        ncdDiscount: this.getNCDRate(parseInt(ncdYears)),
        ncdYears: ncdYears,
        voluntaryExcessDiscount:
          this.getVoluntaryExcessDiscountRate(voluntaryExcess),
        isDirectDiscount,
        isEcoFriendly: true,
        isGovernment: this.isGovernment,
        vehicleType: "electric_motorcycle",
      },
    };
  }

  // Get wattage category for display purposes
  getWattageCategory(wattage) {
    if (wattage < 800) return "Below 800 Watt";
    if (wattage <= 1200) return "800 Watt to 1200 Watt";
    return "Above 1200 Watt";
  }

  //  Get NCD rate based on years
  getNCDRate(ncdYears) {
    const ncdKey = Math.min(ncdYears, 3);
    return this.rate.discounts?.ncd?.[ncdKey] || 0;
  }

  // Get voluntary excess discount rate
  getVoluntaryExcessDiscountRate(voluntaryExcess) {
    if (!voluntaryExcess || voluntaryExcess === "0") return 0;

    const excessValue = parseInt(voluntaryExcess);
    const tiers = this.rate.discounts?.voluntaryExcess || {};

    // Find applicable tier (match exact value)
    return tiers[excessValue] || 0;
  }
}
