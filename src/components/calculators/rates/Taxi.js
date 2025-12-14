// rates/Taxi.js
export const TaxiRates = {
  private: {
    // Own Damage rates for taxi
    od: {
      base: 0.02, // 2% of Sum Insured for all CC
      fixedAddition: {
        '<1000': 1000,       // Below 1000CC
        '1000-1600': 1000,   // 1000CC to 1600CC
        '>1600': 500         // Above 1600CC
      },
      ageLoading: {
        '0-10': 0.1,      // Below 10 years: no loading
        '10+': 0.1      // Above 10 years: 10% addition of (A)
      }
    },
    
    // Third Party rates based on CC
    tp: {
      '<1000cc': 3500,       // Below 1000CC
      '1000-1600cc': 4500,   // 1000CC to 1600CC
      '>1600cc': 6500        // Above 1600CC
    },
    
    // RSD, MD and Terrorism rates
    rsmt: {
      vehicleRate: 0.002,        // 0.20% of Sum Insured for vehicle
      personalRate: 0.00025,     // 0.025% for personal coverage
      driverSumInsured: 500000,  // Fixed sum insured for driver
      passengerSumInsured: 500000 // Fixed sum insured for passenger
    },
    
    // Discount configurations
    discounts: {
      // Voluntary excess discounts (Taxi has different values)
      voluntaryExcess: {
        0: 0,       // No discount for 0 excess
        1000: 0.1,  // 10% discount for 1000 excess
        2000: 0.15, // 15% discount for 2000 excess
        5000: 0.2,  // 20% discount for 5000 excess
        10000: 0.25 // 25% discount for 10000 excess
      },
      
      // NCD discounts for taxi
      ncd: {
        0: 0,      // 0 years: no discount
        1: 0.15,   // 1 year: 15% discount
        2: 0.25,   // 2 years: 25% discount
        3: 0.3     // 3+ years: 30% discount
      },
      
      // Special discounts
      direct: 0.025,  // Direct discount: 2.5%
      
      // Fixed charges
      towingCharge: 500,    // Towing charge for taxi
      stampDuty: 20         // Fixed stamp duty
    },
    
    // Seat premium configuration
    seat: {
      rate: 0.0014,         // 0.14% rate for seat premium
      coveragePerPerson: 500000,  // Coverage per person
      driverCount: 1,       // Always 1 driver
      passengerCount: 4     // Default 4 passengers
    }
  }
};