// rates/ElectricCar.js
export const ElectricCarRates = {
  private: {
    // Own Damage rates for electric cars
    od: {
      // Formula: 0.63% of first 20L + 0.84% of remaining sum - discount
      baseRateFirst20L: 0.0063,  // 0.63% for first 20 lakh
      baseRateRemaining: 0.0084,  // 0.84% for remaining amount
      discount: {
        '<20KW': 3000,  // Rs. 3000 discount for below 20KW
        '>20KW': 4000   // Rs. 4000 discount for above 20KW
      },
      // Age loading for vehicles above 10 years
      ageLoading: {
        '0-10': 0.1,     // Below 10 years: 10% of basic premium
        '10+': 0.1     // Above 10 years: 10% of basic premium
      }
    },
    
    // Third Party rates based on KW
    tp: {
      '<20KW': 3000,   // Below 20KW
      '>20KW': 4000    // Above 20KW
    },
    
    // RSD, MD and Terrorism rates
    rsmt: {
      vehicle: 0.0015,       // 0.15% of Sum Insured for vehicle
      personalRate: 0.00025, // 0.025% for personal coverage
      driverSumInsured: 500000,    // Fixed sum insured for driver
      passengerSumInsured: 500000   // Fixed sum insured for passenger
    },
    
    // Discount configurations
    discounts: {
      // Voluntary excess discounts
      voluntaryExcess: {
        0: 0,       // No discount for 0 excess
        1000: 0.1,  // 10% discount for 1000 excess
        2000: 0.15, // 15% discount for 2000 excess
        5000: 0.2,  // 20% discount for 5000 excess
        10000: 0.25 // 25% discount for 10000 excess
      },
      
      // Extended NCD discounts (electric cars have 0-5 years)
      ncd: {
        0: 0,      // 0 years: no discount
        1: 0.2,    // 1 year: 20% discount
        2: 0.3,    // 2 years: 30% discount
        3: 0.4,    // 3 years: 40% discount
        4: 0.45,   // 4 years: 45% discount
        5: 0.5     // 5+ years: 50% discount
      },
      
      // Special discounts
      direct: 0.025,  // Direct discount: 2.5%
      
      // Fixed charges
      towingCharge: 200,    // Towing charge for electric cars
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