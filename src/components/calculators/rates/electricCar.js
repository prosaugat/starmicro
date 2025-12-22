// src/components/rates/ElectricCar.js
export const ElectricCarRates = {
  private: {
    od: {
      // Slab rates for below 20 lakh
      slabRates: {
        '<20kw': 0.0063,
        '>20kw': 0.0065
      },
      // Rate for above 20 lakh
      above20LakhRate: 0.0084,
      // kW-based discounts (equivalent to CC discounts in private car)
      kwDiscounts: {
        '<20kw': 3000,
        '>20kw': 4000
      },
      ageLoading: { '10+': 0.10 }
    },
    tp: {
      '<20kw': 3000,
      '>20kw': 4000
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
  }
  // NO government rates - only private rates available
};