// src/components/calculators/Rates/TempoRates.js
export const TempoRates = {
  private: {
    od: {
      base: 0.0125,
      ageLoading: { '5-10': 0.10, '10+': 0.20 }
    },
    tp: {
      '<350cc': 2000,
      '>350cc': 3000
    },
    rsmt: {
      vehicleRate: 0.0020,
      personalRate: 0.00025,
      driverSumInsured: 500000,
      passengerSumInsured: 500000
    },
    discounts: {
      voluntaryExcess: { 1000: 0.10, 2000: 0.15, 5000: 0.20, 10000: 0.25 },
      ncd: { '0': 0, '1': 0.15, '2': 0.25, '3+': 0.30 },
      privateRent: 0.25,
      direct: 0.025
    },
    seatPremium: {
      driver: 700,
      passenger: 700
    },
    privateRent:0.25,
    towingCharge: 500
  },
  government: {
    od: {
      base: 0.0075,
      ageLoading: { '5-10': 0.10, '10+': 0.20 }
    },
    tp: {
      '<350cc': 1500,
      '>350cc': 2500
    },
    rsmt: {
      vehicleRate: 0.0020,
      personalRate: 0.00025,
      driverSumInsured: 500000,
      passengerSumInsured: 500000
    },
    discounts: {
      voluntaryExcess: { 1000: 0.10, 2000: 0.15, 5000: 0.20, 10000: 0.25 },
      ncd: { '0': 0, '1': 0.15, '2': 0.25, '3+': 0.30 },
      direct: 0.025
    },
    seatPremium: {
      driver: 600,
      passenger: 600
    },
    towingCharge: 500
  }
};