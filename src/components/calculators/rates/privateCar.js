// src/components/rates/PrivateCarRates.js
export const PrivateCarRates = {
  private: {
    od: {
      // Slab rates for below 20 lakh
      slabRates: {
        '<1000cc': 0.0084,
        '1000-1600cc': 0.0087,
        '>1600cc': 0.0090
      },
      // Rate for above 20 lakh
      above20LakhRate: 0.0112,
      // CC-based discounts
      ccDiscounts: {
        '<1000cc': 3000,
        '1000-1600cc': 4000,
        '>1600cc': 6000
      },
      ageLoading: { '10+': 0.10 }
    },
    tp: {
      '<1000cc': 3000,
      '1000-1600cc': 4000,
      '>1600cc': 6000
    },
    rsmt: {
      vehicleRate: 0.0015,
      personalRate: 0.00025,
      driverSumInsured: 500000,
      passengerSumInsured: 500000
    },
    discounts: { 
      voluntaryExcess: { 1000: 0.10, 2000: 0.15, 5000: 0.20, 10000: 0.25 },
      ncd: { '0': 0, '1': 0.20, '2': 0.30, '3': 0.40, '4': 0.45, '5+': 0.50 },
      direct: 0.025
    },
    seatPremium: {
      driver: 700,
      passenger: 700
    },
    towingCharge: 200
  },
  government: {
    od: {
      slabRates: {
        '<1000cc': 0.0044,
        '1000-1600cc': 0.0048,
        '>1600cc': 0.0051
      },
      above20LakhRate: 0.0062,
      ccDiscounts: {
        '<1000cc': 1000,
        '1000-1600cc': 1500,
        '>1600cc': 2750
      },
      ageLoading: { '10+': 0.10 }
    },
    tp: {
      '<1000cc': 1000,
      '1000-1600cc': 1500,
      '>1600cc': 2750
    },
    rsmt: {
      vehicleRate: 0.0015,
      personalRate: 0.00025,
      driverSumInsured: 500000,
      passengerSumInsured: 500000
    },
    discounts: {
      voluntaryExcess: { 1000: 0.10, 2000: 0.15, 5000: 0.20, 10000: 0.25 },
      ncd: { '0': 0, '1': 0.20, '2': 0.30, '3': 0.40, '4': 0.45, '5+': 0.50 }
      // No direct discount for government vehicles
    },
    seatPremium: {
      driver: 600,
      passenger: 600
    },
    towingCharge: 200
  }
};