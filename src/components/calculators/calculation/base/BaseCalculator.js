// src/components/calculators/calculation/base/BaseCalculator.js
import {
  NCD_OPTIONS,
  VOLUNTARY_EXCESS_OPTIONS,
} from "../../../../config/discountConfig.js";
import { applyVAT } from "../../../../utils/helper.js";

export class BaseCalculator {
  constructor(rateConfig, isGovernment = false) {
    this.rate =
      isGovernment && rateConfig.government
        ? rateConfig.government
        : rateConfig.private;
    this.isGovernment = isGovernment;
    this.rateConfig = rateConfig;
  }

  // Must be implemented by child classes
  calculateOwnDamage(params) {
    throw new Error("calculateOwnDamage must be implemented");
  }

  calculateThirdParty(params) {
    throw new Error("calculateThirdParty must be implemented");
  }

  // Common methods that can be overridden if needed
  applyAgeLoading(premium, ageCategory) {
    const loading = this.rate.od?.ageLoading?.[ageCategory] || 0;
    return premium * (1 + loading);
  }

  getVehicleType() {
    return this.constructor.name.replace("Calculator", "").toLowerCase();
  }

  applyNCDDiscount(premium, ncdYears) {
    const vehicleType = this.getVehicleType();

    // Map calculator names to config keys
    const typeMapping = {
      privatecar: "private_car",
      electriccar: "electric_car",
      electricmotorcycle: "electric_motorcycle",
      passengerbus: "passenger_bus",
      goodstruck: "goods_truck",
      tempo: 'tempo'
    };

    const configType = typeMapping[vehicleType] || vehicleType;
    const ncdConfig = NCD_OPTIONS[configType];

    if (!ncdConfig) {
      return premium; // No config found, no discount
    }

    const ncdYearNum = parseInt(ncdYears);
    let key = "0";

    // Find the correct NCD bracket
    for (let i = ncdConfig.length - 1; i >= 0; i--) {
      const option = ncdConfig[i];
      if (option.value.includes("+")) {
        const baseValue = parseInt(option.value);
        if (ncdYearNum >= baseValue) {
          key = option.value;
          break;
        }
      } else {
        const optionValue = parseInt(option.value);
        if (ncdYearNum >= optionValue) {
          key = option.value;
          break;
        }
      }
    }

    const discount = this.rate.discounts?.ncd?.[key] || 0;
    return premium * (1 - discount);
  }

  applyVoluntaryExcessDiscount(odPremium, voluntaryExcess) {
    if (!voluntaryExcess || voluntaryExcess === "0" || voluntaryExcess === 0) {
      return odPremium;
    }

    const vehicleType = this.getVehicleType();
    const typeMapping = {
      privatecar: "private_car",
      electriccar: "electric_car",
      electricmotorcycle: "electric_motorcycle",
      passengerbus: "passenger_bus",
      goodstruck: "goods_truck",
    };

    const configType = typeMapping[vehicleType] || vehicleType;
    const excessConfig = VOLUNTARY_EXCESS_OPTIONS[configType];

    if (!excessConfig) {
      return odPremium; // No config found, no discount
    }

    const excessValue = parseInt(voluntaryExcess);

    // Validate that the selected excess is in the allowed options
    const allowedValues = excessConfig.map((opt) => parseInt(opt.value));
    if (!allowedValues.includes(excessValue)) {
      return odPremium; // Invalid excess value
    }

    // Apply discount from rate configuration
    const tiers = this.rate.discounts?.voluntaryExcess || {};
    const applicableTiers = Object.keys(tiers)
      .map((tier) => parseInt(tier))
      .filter((tier) => excessValue >= tier)
      .sort((a, b) => b - a);

    if (applicableTiers.length > 0) {
      const bestTier = applicableTiers[0];
      return odPremium * (1 - tiers[bestTier]);
    }

    return odPremium;
  }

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
    if (!isRSMTCoverage) {
      return {
        total: 0,
        breakdown: {
          vehicle: 0,
          driver: 0,
          passenger: 0,
          helper: 0,
          conductor: 0,
        },
      };
    }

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
      total: total,
      breakdown: breakdown,
    };
  }

  applySpecialDiscounts(odPremium, params) {
    let premium = odPremium;

    // Direct business discount
    if (!this.isGovernment && params.isDirectDiscount && this.rate.discounts?.direct) {
      premium *= 1 - this.rate.discounts.direct;
    }

    // Eco-friendly discount for electric vehicles
    if (params.isEcoFriendly && this.rate.discounts?.ecoFriendly) {
      premium *= 1 - this.rate.discounts.ecoFriendly;
    }

    // Private rent discount
    if (!this.isGovernment && params.isPrivateRent && this.rate.discounts?.privateRent) {
      premium *= 1 - this.rate.discounts.privateRent;
    }

    // Own goods carrying discount
    if (!this.isGovernment && params.isOwnGoodsCarrying && this.rate.discounts?.ownGoodsCarrying) {
      premium *= 1 - this.rate.discounts.ownGoodsCarrying;
    }

    return premium;
  }

  compute(params) {
    const {
      sumInsured = 0,
      ageOfVehicle = 0,
      cubicCapacity = 0,
      horsepower = 0,
      passengerCount = 0,
      driverCount = 1,
      helperCount = 0,
      conductorCount = 0,
      totalSeats = 5, // Ensure this is included
      voluntaryExcess = "0",
      ncdYears = "0",
      isDirectDiscount = false,
      isTowingRequired = false,
      isEcoFriendly = false,
      isPrivateRent = false,
      isOwnGoodsCarrying = false,
      goodsCarryingCapacity = 0,
      passengerCarryingCapacity = 0,
      rsmtCoverage = false,
      rsmtCoverageType = "vehicle",
    } = params;

    // Get vehicle type properly
    const vehicleType = this.getVehicleType();

    // Determine age category based on vehicle type
    let ageCategory = "0-10"; // Default for private cars

    if (vehicleType === "privatecar") {
      // Private cars use 0-10 and 10+ categories for both government and private
      ageCategory = ageOfVehicle > 10 ? "10+" : "0-10";
    } else {
      // Other vehicles use 0-5, 5-10, 10+ categories
      if (ageOfVehicle > 10) ageCategory = "10+";
      else if (ageOfVehicle > 5) ageCategory = "5-10";
      else ageCategory = "0-5";
    }

    // Calculate Own Damage Premium
    const odResult = this.calculateOwnDamage({
      sumInsured,
      cubicCapacity,
      horsepower,
      ageCategory,
      ageOfVehicle,
      goodsCarryingCapacity,
      passengerCarryingCapacity,
    });

    let odPremium = typeof odResult === "object" ? odResult.total : odResult;
    const odBreakdown = typeof odResult === "object" ? odResult.breakdown : {};
    // Use basePremium for odPremiumBeforeDiscounts if available
    const odPremiumBeforeDiscounts = odBreakdown.basePremium || odPremium;

    // Apply discounts and loadings IN CORRECT ORDER
    // Age loading is already applied in calculateOwnDamage for private cars
    odPremium = this.applyVoluntaryExcessDiscount(odPremium, voluntaryExcess);
    odPremium = this.applyNCDDiscount(odPremium, parseInt(ncdYears));
    odPremium = this.applySpecialDiscounts(odPremium, {
      isDirectDiscount,
      isEcoFriendly,
      isPrivateRent,
      isOwnGoodsCarrying,
    });

    // Calculate Third Party Premium
    const tpPremiumBeforeNCD = this.calculateThirdParty({
      cubicCapacity,
      horsepower,
      ageOfVehicle,
      goodsCarryingCapacity,
      passengerCarryingCapacity,
    });

    // Apply NCD to get the final TP premium
    const tpPremium = this.applyNCDDiscount(
      tpPremiumBeforeNCD,
      parseInt(ncdYears)
    );

    // Calculate RSMT
    const rsmtResult = this.calculateRSMT({
      sumInsured,
      driverCount,
      passengerCount,
      helperCount,
      conductorCount,
      isRSMTCoverage: rsmtCoverage,
      rsmtCoverageType: rsmtCoverageType,
    });

    const rsmtPremium = rsmtResult.total;

    // Calculate towing charge (should be 200 for private cars)
    const towingCharge = isTowingRequired ? this.rate?.towingCharge || 200 : 0;

    // Calculate seat premium
    // Calculate seat premium and breakdown
    let seatPremium = 0;
    let seatBreakdown = null;

    if (vehicleType === "privatecar" || vehicleType === "tempo") {
      const actualTotalSeats = params.totalSeats || 5;
      if (this.calculateSeatPremium) {
        const driverRate = this.rate.seatPremium?.driver || 0;
        const passengerRate = this.rate.seatPremium?.passenger || 0;
        const driverPremium = 1 * driverRate;
        const passengerCount = Math.max(0, actualTotalSeats - 1);
        const passengerPremium = passengerCount * passengerRate;
        seatPremium = driverPremium + passengerPremium;

        seatBreakdown = {
          driver: driverPremium,
          passenger: passengerPremium,
          passengerCount,
          total: seatPremium,
        };
      }
    }
    // Calculate totals
    const subtotal = odPremium + towingCharge + tpPremium + rsmtPremium  + seatPremium;
    const vat = applyVAT(subtotal);
    const stampDuty = 20;
    const totalPremium = subtotal + vat + stampDuty;

    return {
      odPremium: odPremium.toFixed(2),
      odPremiumBeforeDiscounts: odPremiumBeforeDiscounts.toFixed(2),
      tpPremiumBeforeNCD: tpPremiumBeforeNCD.toFixed(2),
      tpPremium: tpPremium.toFixed(2),
      rsmtPremium: rsmtPremium.toFixed(2),
      odBreakdown: odBreakdown,
      rsmtBreakdown: rsmtResult.breakdown,
      towingCharge: towingCharge.toFixed(2),
      seatPremium: seatPremium.toFixed(2),
      seatBreakdown: seatBreakdown,
      subtotal: subtotal.toFixed(2),
      vat: vat.toFixed(2),
      stampDuty: stampDuty.toFixed(2),
      totalPremium: totalPremium.toFixed(2),
      breakdown: {
        baseRate: this.rate.od?.slabRates?.[odBreakdown.ccCategory] || 0,
        ageCategory,
        ageLoading: this.rate.od?.ageLoading?.[ageCategory] || 0,
        ncdDiscount: this.rate.discounts?.ncd?.[ncdYears] || 0,
        ncdYears: ncdYears,
        voluntaryExcessDiscount:
          this.getVoluntaryExcessDiscountRate(voluntaryExcess),
        isDirectDiscount: params.isDirectDiscount || false,
        isGovernment: this.isGovernment,
        vehicleType: vehicleType,
        isPrivateRent: params.isPrivateRent || false,
      },
    };
  }

  getVoluntaryExcessDiscountRate(voluntaryExcess) {
    if (!voluntaryExcess || voluntaryExcess === "0") return 0;

    const excessValue = parseInt(voluntaryExcess);
    const tiers = this.rate.discounts?.voluntaryExcess || {};

    const applicableTiers = Object.keys(tiers)
      .map((tier) => parseInt(tier))
      .filter((tier) => excessValue >= tier)
      .sort((a, b) => b - a);

    return applicableTiers.length > 0 ? tiers[applicableTiers[0]] : 0;
  }
}
