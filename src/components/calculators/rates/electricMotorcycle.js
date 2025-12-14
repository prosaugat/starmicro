// rates/ElectricMotorcycle.js
export const ElectricMotorcycleRates = {
  private: {
    // Own Damage rates
    od: {
      base: 0.015, // 1.5% of Sum Insured for all wattages
      ageLoading: {
        "0-5": 0.015, // Below 5 years: 1.5% of basic premium
        "5-10": 0.15, // 5-10 years: 15% of basic premium
        "10+": 0.25, // Above 10 years: 25% of basic premium
      },
    },

    // Third Party rates based on wattage
    tp: {
      "<800W": 1500, // Below 800 Watt
      "800-1200W": 1700, // 800 Watt to 1200 Watt
      ">1200W": 1900, // Above 1200 Watt
    },

    // RSD, MD and Terrorism rates
    rsmt: {
      vehicle: 0.0015, // 0.15% of Sum Insured for vehicle
      personalRate: 0.00025, // 0.025% for personal coverage
      driverSumInsured: 500000, // Fixed sum insured for driver
      passengerSumInsured: 500000, // Fixed sum insured for passenger
    },

    // Discount configurations
    discounts: {
      // Voluntary excess discounts
      voluntaryExcess: {
        0: 0, // No discount for 0 excess
        500: 0.1, // 10% discount for 500 excess
        1000: 0.15, // 15% discount for 1000 excess
        2000: 0.2, // 20% discount for 2000 excess
      },

      // NCD discounts
      ncd: {
        0: 0, // 0 years: no discount
        1: 0.15, // 1 year: 15% discount
        2: 0.25, // 2 years: 25% discount
        3: 0.35, // 3+ years: 35% discount
      },

      // Special discounts
      ecoFriendly: 0.25, // Eco-friendly discount: 25%
      direct: 0.025, // Direct discount: 2.5%

      // Fixed amounts
      stampDuty: 20, // Fixed stamp duty
    },
  }
   // No government variant
};
