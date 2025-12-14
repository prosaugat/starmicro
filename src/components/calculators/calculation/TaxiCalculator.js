// calculators/TaxiCalculator.js
import { TaxiRates } from '../Rates/Taxi.js';
import { BaseCalculator } from './Base/BaseCalculator.js';

export class TaxiCalculator extends BaseCalculator {
  constructor(isGovernment = false) {
    super(TaxiRates, isGovernment);
  }

  // Calculate Own Damage Premium for taxi
  calculateOwnDamage(params) {
    const { sumInsured, cubicCapacity: cc, ageCategory } = params;

    // Basic premium = 2% of Sum Insured
    let premium = sumInsured * this.rate.od.base;

    // Add fixed addition based on CC category
    let fixedAddition;
    let ccCategory;

    if (cc < 1000) {
      fixedAddition = this.rate.od.fixedAddition["<1000"];
      ccCategory = "<1000cc";
    } else if (cc <= 1600) {
      fixedAddition = this.rate.od.fixedAddition["1000-1600"];
      ccCategory = "1000-1600cc";
    } else {
      fixedAddition = this.rate.od.fixedAddition[">1600"];
      ccCategory = ">1600cc";
    }

    premium += fixedAddition;

    // Store breakdown for detailed view
    const breakdown = {
      base: sumInsured * this.rate.od.base,
      fixedAddition: fixedAddition,
      ccCategory: ccCategory,
      calculation: `2% of Rs. ${sumInsured.toLocaleString()} + Rs. ${fixedAddition}`,
    };

    // Apply age loading (10% for vehicles above 10 years)
    const premiumWithAgeLoading = this.applyAgeLoading(premium, ageCategory);
    const ageLoadingAmount =
      premium * (this.rate.od.ageLoading[ageCategory] || 0);

    return {
      total: premiumWithAgeLoading,
      breakdown: {
        ...breakdown,
        basicPremium: premium,
        ageLoading: ageLoadingAmount,
        ageCategory: ageCategory,
        finalPremium: premiumWithAgeLoading,
      },
    };
  }

  // Calculate Third Party Premium based on CC
  calculateThirdParty(params) {
    const { cubicCapacity: cc } = params;

    // Determine CC category and return TP premium
    if (cc < 1000) {
      return this.rate.tp["<1000cc"];
    } else if (cc <= 1600) {
      return this.rate.tp["1000-1600cc"];
    } else {
      return this.rate.tp[">1600cc"];
    }
  }

  // Override getVehicleType to identify as taxi
  getVehicleType() {
    return "taxi";
  }

  // Calculate seat premium for taxi
  calculateSeatPremium(params) {
    const { passengerCount = 4 } = params; // Default 4 passengers as per Excel

    const driverPremium =
      this.rate.seat.driverCount *
      this.rate.seat.coveragePerPerson *
      this.rate.seat.rate;

    const passengerPremium =
      passengerCount * this.rate.seat.coveragePerPerson * this.rate.seat.rate;

    return driverPremium + passengerPremium;
  }

  // Apply special discounts for taxi
  applySpecialDiscounts(odPremium, params) {
    let premium = odPremium;

    // Apply direct discount if applicable (2.5%)
    if (params.isDirectDiscount && this.rate.discounts?.direct) {
      premium *= 1 - this.rate.discounts.direct;
    }

    return premium;
  }

  // Override NCD discount application for taxi
  applyNCDDiscount(premium, ncdYears) {
    const ncdKey = Math.min(ncdYears, 3); // Cap at 3+ years
    const discountRate = this.rate.discounts?.ncd?.[ncdKey] || 0;
    return premium * (1 - discountRate);
  }

  // Calculate total premium with detailed breakdown for taxi
  compute(params) {
    // Extract parameters with defaults
    const {
      sumInsured = 0,
      ageOfVehicle = 0,
      cubicCapacity = 0,
      voluntaryExcess = "0",
      ncdYears = "0",
      isDirectDiscount = false,
      isTowingRequired = false,
      passengerCount = 4, // Default 4 passengers for taxi
      driverCount = 1, // Always 1 driver
      rsmtCoverage = false,
      rsmtCoverageType = "vehicle",
    } = params;

    // Determine age category based on Excel (0-10, 10+ for taxi)
    let ageCategory = ageOfVehicle > 10 ? "10+" : "0-10";

    // Calculate Own Damage Premium
    const odResult = this.calculateOwnDamage({
      sumInsured,
      cubicCapacity,
      ageCategory,
    });

    let odPremium = odResult.total;
    const odBreakdown = odResult.breakdown;
    const odPremiumBeforeDiscounts = odPremium;

    // Apply voluntary excess discount
    odPremium = this.applyVoluntaryExcessDiscount(odPremium, voluntaryExcess);

    // Apply NCD discount (taxi has 0/15%/25%/30% for 0/1/2/3+ years)
    odPremium = this.applyNCDDiscount(odPremium, parseInt(ncdYears));

    // Apply special discounts (only direct discount for taxi)
    odPremium = this.applySpecialDiscounts(odPremium, {
      isDirectDiscount,
    });

    // Calculate Third Party Premium
    const tpPremiumBeforeNCD = this.calculateThirdParty({ cubicCapacity });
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

    // Towing charge (500 for taxi per Excel)
    const towingCharge = isTowingRequired
      ? this.rate.discounts?.towingCharge || 500
      : 0;

    // Seat premium
    const seatPremium = this.calculateSeatPremium({ passengerCount });

    // Calculate totals
    const subtotal =
      odPremium + tpPremium + rsmtPremium + towingCharge + seatPremium;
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
      towingCharge: towingCharge.toFixed(2),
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
        fixedAddition: odBreakdown.fixedAddition,
        ccCategory: odBreakdown.ccCategory,
        ageCategory,
        ageLoading: this.rate.od.ageLoading[ageCategory] || 0,
        ncdDiscount: this.getNCDRate(parseInt(ncdYears)),
        ncdYears: ncdYears,
        voluntaryExcessDiscount:
          this.getVoluntaryExcessDiscountRate(voluntaryExcess),
        isDirectDiscount,
        isGovernment: this.isGovernment,
        vehicleType: "taxi",
      },
    };
  }

  // Get NCD rate based on years for taxi
  getNCDRate(ncdYears) {
    const ncdKey = Math.min(ncdYears, 3);
    return this.rate.discounts?.ncd?.[ncdKey] || 0;
  }

  // Get voluntary excess discount rate for taxi
  getVoluntaryExcessDiscountRate(voluntaryExcess) {
    if (!voluntaryExcess || voluntaryExcess === "0") return 0;

    const excessValue = parseInt(voluntaryExcess);
    const tiers = this.rate.discounts?.voluntaryExcess || {};

    // Find applicable tier (match exact value)
    return tiers[excessValue] || 0;
  }

  // Get CC category description
  getCCCategory(cc) {
    if (cc < 1000) return "Below 1000CC";
    if (cc <= 1600) return "1000CC to 1600CC";
    return "Above 1600CC";
  }
}
