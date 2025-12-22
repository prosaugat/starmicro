// src/components/rates/MotorcycleRates.js
export const MotorcycleRates = {
  private: {
    od: {
      base: 0.015,
      ageLoading: { '5-10': 0.15, '10+': 0.25 }
    },
    tp: {
      '<150cc': 1500,
      '150-250cc': 1700,
      '>250cc': 1900
    },
    rsmt: {
      vehicleRate: 0.0015,
      personalRate: 0.00025,
      driverSumInsured: 500000,
      passengerSumInsured: 500000
    },
    
    discounts: { 
      voluntaryExcess: { 500: 0.10, 1000: 0.15, 2000: 0.20 },
      ncd: { '0': 0, '1': 0.15, '2': 0.25, '3+': 0.35 },
      direct: 0.025
    }
  },
  government: {
    od: {
      base: 0.01,
      ageLoading: { '5-10': 0.15, '10+': 0.25 }
    },
    tp: {
      '<150cc': 1250,
      '>150cc': 1500
    },
    rsmt: {
      vehicleRate: 0.0015,
      personalRate: 0.00025,
      driverSumInsured: 500000,
      passengerSumInsured: 500000
    },
    discounts: {
      voluntaryExcess: { 500: 0.10, 1000: 0.15, 2000: 0.20 },
      ncd: { '0': 0, '1': 0.15, '2': 0.25, '3+': 0.35 }
    }
  }
};