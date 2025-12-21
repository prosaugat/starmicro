// rates/Taxi.js
export const TaxiRates = {
  private: {
    // Own Damage rates for taxi
    od: {
      base: 0.02, // 2% of Sum Insured for all CC
      fixedAddition: {
        '<1000cc': 1000,       // Below 1000CC
        '1000-1600cc': 1000,   // 1000CC to 1600CC
        '>1600cc': 500         // Above 1600CC
      },
      ageLoading: {
        '0-10': 0,      // Below 10 years: no loading
        '10+': 0.1      // Above 10 years: 10% addition of (A)
      }
    },
    tp: {
      '<1000cc': 3500,       // Below 1000CC
      '1000-1600cc': 4500,   // 1000CC to 1600CC
      '>1600cc': 6500        // Above 1600CC
    },
    rsmt: {
      vehicleRate: 0.002,        // 0.20% of Sum Insured for vehicle
      personalRate: 0.00025,     // 0.025% for personal coverage
      driverSumInsured: 500000,  // Fixed sum insured for driver
      passengerSumInsured: 500000 // Fixed sum insured for passenger
    }, discounts: { 
      voluntaryExcess: { 1000: 0.10, 2000: 0.15, 5000: 0.20, 10000: 0.25 },
      ncd: { '0': 0, '1': 0.15, '2': 0.25, '3+': 0.30},
      direct: 0.025
    },
    seatPremium: {
      driver: 700,
      passenger: 700
    },
    towingCharge: 500
  }
};