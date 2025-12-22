// src/components/rates/PassengerBusRates.js
export const passengerBusRates = {
  private: {
    od: {
      base: 0.0125, // 1.25% for private vehicles
      fixedDeduction: {
        '<18': 2000, // Below 18 seats
        '>18': 2500  // 19+ seats
      },
      ageLoading: { '5-10': 0.10, '10+': 0.20 },
      trailor: {
        base: 0.0125, // 1.25% for trailor
        fixedDeduction: 200
      }
    },
    tp: {
      '<14': 6500,
      '15-18': 7500,
      '19-35': 9000,
      '>35': 10000,
      trailor: 1000
    },
    rsmt: {
      vehicleRate: 0.0020, // 0.20%
      personalRate: 0.00025, // 0.025%
      driverSumInsured: 500000,
      passengerSumInsured: 500000
    },
    seatPremium: {
      driver: 700,
      passenger: 700
    },
    discounts: {
      voluntaryExcess: { 1000: 0.10, 2000: 0.15, 5000: 0.20, 10000: 0.25 },
      ncd: { '0': 0, '1': 0.15, '2': 0.25, '3+': 0.30 },
      privateRent: 0.25,
      direct: 0.025
    },
    towingCharge: 500
  },
  government: {
    od: {
      base: 0.0075, // 0.75% for government vehicles
      fixedDeduction: 2000, // Flat for all seats
      ageLoading: { '5-10': 0.10, '10+': 0.20 },
      trailor: {
        base: 0.0075, // 0.75% for trailor
        fixedDeduction: 200
      }
    },
    tp: {
      '<20': 5500,
      '>20': 8500,
      trailor: 1000
    },
    rsmt: {
      vehicleRate: 0.0020, // 0.20%
      personalRate: 0.00025, // 0.025%
      driverSumInsured: 500000,
      passengerSumInsured: 500000
    },
    seatPremium: {
      driver: 600,
      passenger: 600
    },
    discounts: {
      voluntaryExcess: { 1000: 0.10, 2000: 0.15, 5000: 0.20, 10000: 0.25 },
      ncd: { '0': 0, '1': 0.15, '2': 0.25, '3+': 0.30 },
      direct: 0.025
    },
    towingCharge: 500
  }
};