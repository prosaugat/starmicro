export const tractorRates = {
  private: {
    od: {
      tractor: 0.01,
      trailer: { rate: 0.0125, fixedDeduction: 200 },
      ageLoading: { '5-10': 0.10, '10+': 0.20 }
    },
    tp: {
      tractor: {
        '<15hp': 1500,
        '15-20hp': 2000,
        '>20hp': 5500
      },
      trailer: 1000
    },
    rsd: { vehicle: 0.0020, personal: 0.00025 },
    discounts: {
      privateRent: 0.25,
      direct: 0.025
    }
  },
  government: {
    od: {
      tractor: 0.005,
      trailer: { rate: 0.0075, fixedDeduction: 200 },
      ageLoading: { '5-10': 0.10, '10+': 0.20 }
    },
    tp: {
      tractor: {
        '<15hp': 750,
        '15-20hp': 1000,
        '>20hp': 2750
      },
      trailer: 1000
    },
    rsd: { vehicle: 0.0020, personal: 0.00025 }
  }
};