// src/components/calculators/calculation/PassengerBusCalculator.js
import { BaseCalculator } from "./base/BaseCalculator";
import { passengerBusRates } from "../rates/passengerBus.js";

export class PassengerBusCalculator extends BaseCalculator {
  constructor(isGovernment = false) {
    super(passengerBusRates, isGovernment);
  }

  determineAgeCategory(params) {
    const ageOfVehicle = parseInt(params.ageOfVehicle) || 0;
    if (ageOfVehicle > 10) return "10+";
    if (ageOfVehicle > 5) return "5-10";
    return "0-5";
  }

  calculateOwnDamage(params) {
    const { 
      sumInsured, 
      trailorSumInsured = 0, 
      totalSeats: seats, 
      ageCategory 
    } = params;
    
    // Calculate main vehicle premium
    let basePremium = sumInsured * this.rate.od.base;
    
    // Apply fixed deduction based on seat totalSeats
    if (this.isGovernment) {
      basePremium -= this.rate.od.fixedDeduction;
    } else {
      if (seats <= 18) {
        basePremium -= this.rate.od.fixedDeduction['<18'];
      } else {
        basePremium -= this.rate.od.fixedDeduction['>18'];
      }
    }
    
    // Calculate trailor premium if applicable
    let trailorPremium = 0;
    if (trailorSumInsured > 0) {
      trailorPremium = trailorSumInsured * this.rate.od.trailor.base;
      trailorPremium -= this.rate.od.trailor.fixedDeduction;
    }
    
    // Apply age loading to main vehicle premium only
    let mainPremiumWithAgeLoading = this.applyAgeLoading(basePremium, ageCategory);
    let totalPremium = mainPremiumWithAgeLoading + trailorPremium;
    
    return {
      total: totalPremium,
      breakdown: {
        mainVehicle: basePremium,
        trailor: trailorPremium,
        ageCategory,
        basePremium: totalPremium // For OD discount calculations
      }
    };
  }

  calculateThirdParty(params) {
    const { totalSeats: seats, trailorSumInsured = 0 } = params;
    
    let tpPremium = 0;
    let trailorTppremium = 0;
    
    if (this.isGovernment) {
      tpPremium = seats <= 20 ? this.rate.tp['<20'] : this.rate.tp['>20'];
    } else {
      if (seats < 14) tpPremium = this.rate.tp['<14'];
      else if (seats <= 18) tpPremium = this.rate.tp['15-18'];
      else if (seats <= 35) tpPremium = this.rate.tp['19-35'];
      else tpPremium = this.rate.tp['>35'];
    }
    
    // Add trailor TP if applicable
    if (trailorSumInsured > 0) {
      trailorTppremium = this.rate.tp.trailor;
    }
    
    return {
      total: tpPremium + trailorTppremium,
      breakdown: {
        ccCategory: seats,
        basePremium: tpPremium + trailorTppremium
      }
    };
  }

  calculateSeatPremium(params) {
    const { totalSeats: seats = 0 } = params;
    const driverPremium = 1 * this.rate.seatPremium.driver;
    const passengerCount = Math.max(0, seats - 1);
    const passengerPremium = passengerCount * this.rate.seatPremium.passenger;
    
    return {
      total: driverPremium + passengerPremium,
      breakdown: {
        driver: driverPremium,
        passenger: passengerPremium,
        passengerCount,
        total: driverPremium + passengerPremium
      }
    };
  }
  
  applySpecialDiscounts(premium, params) {
    let result = premium;
    
    // Private rent discount (private vehicles only)
    if (!this.isGovernment && params.isPrivateRent && this.rate.discounts?.privateRent) {
      result *= (1 - this.rate.discounts.privateRent);
    }
    
    // Direct discount (private vehicles only)
    if (!this.isGovernment && params.isDirectDiscount && this.rate.discounts?.direct) {
      result *= (1 - this.rate.discounts.direct);
    }
    
    return result;
  }
}