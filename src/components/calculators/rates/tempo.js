export const tempoRates = {
  private: {
    od: {
      base: 0.0125,
      fixedDeduction: 0,
      ageLoading: { '5-10': 0.10, '10+': 0.20 }
    },
    tp: {
      '<350cc': 2000,
      '>350cc': 3000
    },
    rsd: { vehicle: 0.0020, personal: 0.00025 },
    discounts: {
      privateRent: 0.25,
      direct: 0.025
    }
  },
  government: {
    od: {
      base: 0.0075,
      fixedDeduction: 0,
      ageLoading: { '5-10': 0.10, '10+': 0.20 }
    },
    tp: {
      '<350cc': 1500,
      '>350cc': 2500
    },
    rsd: { vehicle: 0.0020, personal: 0.00025 }
  }
};