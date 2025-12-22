// src/components/rates/GoodsTruckRates.js
export const GoodsTruckRates = {
  private: {
    od: {
      base: 0.0125, // 1.25% of Sum Insured
      fixedDeduction: {
        '<3ton': 1500, // Below 3 Ton
        '>3ton': 3000  // Above 3.01 Ton
      },
      extraLoadingCharge: 500, // Rs. 500 per ton exceeding 3 tons
      ageLoading: { '5-10': 0.10, '10+': 0.20 }
    },
    tp: {
      '<3ton': 6500,
      '>3ton': 10000,
      trailor: 1000  // Add this line
    },
    rsmt: {
      vehicleRate: 0.0020, // 0.20%
      personalRate: 0.00025, // 0.025%
      driverSumInsured: 500000,
      passengerSumInsured: 500000,
      helperSumInsured: 500000,
      conductorSumInsured: 500000
    },
    discounts: {
      voluntaryExcess: { 1000: 0.10, 2000: 0.15, 5000: 0.20, 10000: 0.25 },
      ncd: { '0': 0, '1': 0.15, '2': 0.25, '3+': 0.30 },
      ownGoodsCarrying: 0.25,
      direct: 0.025
    },
    seatPremium: {
      driver: 700,
      passenger: 700,
      helper: 700,
      conductor: 700
    },
    towingCharge: 500
  },
  government: {
    od: {
      base: 0.0075, // 0.75% of Sum Insured
      fixedDeduction: {
        '<3ton': 1500, // Below 3 Ton
        '>3ton': 3000  // Above 3.01 Ton
      },
      extraLoadingCharge: 500, // Rs. 500 per ton exceeding 3 tons
      ageLoading: { '5-10': 0.10, '10+': 0.20 }
    },
    tp: {
      '<3ton': 5500,
      '>3ton': 8500,
      trailor: 1000  // Add this line
    },
    rsmt: {
      vehicleRate: 0.0020, // 0.20%
      personalRate: 0.00025, // 0.025%
      driverSumInsured: 500000,
      passengerSumInsured: 500000,
      helperSumInsured: 500000,
      conductorSumInsured: 500000
    },
    discounts: {
      voluntaryExcess: { 1000: 0.10, 2000: 0.15, 5000: 0.20, 10000: 0.25 },
      ncd: { '0': 0, '1': 0.15, '2': 0.25, '3+': 0.30 },
      direct: 0.025 // No own goods carrying discount for government
    },
    seatPremium: {
      driver: 600,
      passenger: 600,
      helper: 600,
      conductor: 600
    },
    towingCharge: 500
  }
};