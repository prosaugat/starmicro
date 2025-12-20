
// calculators/ElectricCarCalculator.js

import { ElectricCarRates } from "../Rates/electricCar.js";
import { BaseCalculator } from "./Base/BaseCalculator.js";

export class ElectricCarCalculator extends BaseCalculator {
  constructor(isGovernment = false) {
    super(ElectricCarRates, isGovernment);
  }

  // Calculate Own Damage Premium for electric car
  calculateOwnDamage(params) {
    const { sumInsured, ageCategory, kilowatt } = params;

    // Determine base rate and discount based on KW
    const baseRate = kilowatt <= 20 ? 0.0063 : 0.0065;
    const discount = kilowatt <= 20 ? 3000 : 4000;

    // Calculate premium based on sum insured
    let premium;

    if (sumInsured <= 2000000) {
      // If sum insured is 20L or less, use base rate only
      premium = sumInsured * baseRate - discount;
    } else {
      // If sum insured is more than 20L
      // First 20L at base rate, remaining at 0.84%
      const first20L = 2000000 * baseRate;
      const remaining = (sumInsured - 2000000) * 0.0084;
      premium = first20L + remaining - discount;
    }

    // Store breakdown for detailed view
    const breakdown = {
      baseRate: baseRate,
      discount: discount,
      kilowattCategory: kilowatt <= 20 ? "<20KW" : ">20KW",
      calculation:
        sumInsured <= 2000000
          ? `${(baseRate * 100).toFixed(
              2
            )}% of Rs. ${sumInsured.toLocaleString()} - Rs. ${discount}`
          : `${(baseRate * 100).toFixed(
              2
            )}% of first Rs. 20,00,000 + 0.84% of remaining Rs. ${(
              sumInsured - 2000000
            ).toLocaleString()} - Rs. ${discount}`,
    };

    // Apply age loading (returns both premium and breakdown)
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

  // Calculate Third Party Premium based on KW
  calculateThirdParty(params) {
    const { kilowatt } = params;

    // Determine KW category and return TP premium
    return kilowatt <= 20 ? this.rate.tp["<20KW"] : this.rate.tp[">20KW"];
  }

  // Override applyAgeLoading for electric cars
  applyAgeLoading(premium, ageCategory) {
    const loadingRate = this.rate.od.ageLoading[ageCategory] || 0;
    return premium * (1 + loadingRate);
  }

  // Override getVehicleType to identify as electric car
  getVehicleType() {
    return "electriccar";
  }

  // Calculate seat premium for electric cars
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

  // Apply special discounts for electric cars
  applySpecialDiscounts(odPremium, params) {
    let premium = odPremium;

    // Apply direct discount if applicable (2.5%)
    if (params.isDirectDiscount && this.rate.discounts?.direct) {
      premium *= 1 - this.rate.discounts.direct;
    }

    return premium;
  }

  // Override NCD discount application for electric cars
  applyNCDDiscount(premium, ncdYears) {
    const ncdKey = Math.min(ncdYears, 5); // Cap at 5+ years
    const discountRate = this.rate.discounts?.ncd?.[ncdKey] || 0;
    return premium * (1 - discountRate);
  }

  // Calculate total premium with detailed breakdown
  compute(params) {
    // Extract parameters with defaults
    const {
      sumInsured = 0,
      ageOfVehicle = 0,
      kilowatt = 0,
      voluntaryExcess = "0",
      ncdYears = "0",
      isDirectDiscount = false,
      isTowingRequired = false,
      passengerCount = 4, // Default 4 passengers
      driverCount = 1, // Always 1 driver
      rsmtCoverage = false,
      rsmtCoverageType = "vehicle",
    } = params;

    // Determine age category based on Excel (0-10, 10+)
    let ageCategory = ageOfVehicle > 10 ? "10+" : "0-10";

    // 1. Calculate Own Damage Premium
    const odResult = this.calculateOwnDamage({
      sumInsured,
      ageCategory,
      kilowatt,
    });

    let odPremium = odResult.total;
    const odBreakdown = odResult.breakdown;
    const odPremiumBeforeDiscounts = odPremium;

    // Apply voluntary excess discount
    odPremium = this.applyVoluntaryExcessDiscount(odPremium, voluntaryExcess);

    // Apply NCD discount (using extended NCD for electric cars)
    odPremium = this.applyNCDDiscount(odPremium, parseInt(ncdYears));

    // Apply special discounts (only direct discount)
    odPremium = this.applySpecialDiscounts(odPremium, {
      isDirectDiscount,
      isEcoFriendly: false, // No eco-friendly discount for electric cars
    });

    // Calculate Third Party Premium
    const tpPremiumBeforeNCD = this.calculateThirdParty({ kilowatt });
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

    // Towing charge (200 for electric cars per Excel)
    const towingCharge = isTowingRequired
      ? this.rate.discounts?.towingCharge || 200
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
        baseRate: odBreakdown.baseRate,
        discount: odBreakdown.discount,
        kilowattCategory: kilowatt <= 20 ? "<20KW" : ">20KW",
        ageCategory,
        ageLoading: this.rate.od.ageLoading[ageCategory] || 0,
        ncdDiscount: this.getNCDRate(parseInt(ncdYears)),
        ncdYears: ncdYears,
        voluntaryExcessDiscount:
          this.getVoluntaryExcessDiscountRate(voluntaryExcess),
        isDirectDiscount,
        isGovernment: this.isGovernment,
        vehicleType: "electric_car",
      },
    };
  }

  // Get NCD rate based on years for electric cars
  getNCDRate(ncdYears) {
    const ncdKey = Math.min(ncdYears, 5);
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

  // Get KW category description
  getKWCategory(kilowatt) {
    return kilowatt <= 20 ? "Below 20KW" : "Above 20KW";
  }
}
