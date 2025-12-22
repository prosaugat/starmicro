// src/components/rates/ElectricMotorcycleRates.js
export const ElectricMotorcycleRates = {
  private: {
    od: {
      base: 0.015, // 1.5% of Sum Insured
      ageLoading: { '5-10': 0.15, '10+': 0.25 }
    },
    tp: {
      '<800W': 1500,        // Below 800 Watt
      '800-1200W': 1700,    // 800 to 1200 Watt  
      '>1200W': 1900        // Above 1200 Watt
    },
    rsmt: {
      vehicleRate: 0.0015,        // 0.15% of Sum Insured
      personalRate: 0.00025,      // 0.025% of Rs. 500,000
      driverSumInsured: 500000,
      passengerSumInsured: 500000
    },
    discounts: { 
      voluntaryExcess: { 500: 0.10, 1000: 0.15, 2000: 0.20 },
      ncd: { '0': 0, '1': 0.15, '2': 0.25, '3+': 0.35 },
      direct: 0.025,
      ecoFriendly: 0.25          // Eco-Friendly discount instead of Private Rent
    },
    // No seat premium for motorcycles (handled in BaseCalculator)
    towingCharge: 200
  }
  // No government rates - only private rates available
};