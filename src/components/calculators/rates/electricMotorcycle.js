export const electricMotorcycleRates = {
  private: {
    od: {
      base: 0.015,
      ageLoading: { '5-10': 0.15, '10+': 0.25 }
    },
    tp: {
      '<800W': 1500,
      '800-1200W': 1700,
      '>1200W': 1900
    },
    rsd: { vehicle: 0.0015, personal: 0.00025 },
    discounts: {
      ecoFriendly: 0.25,
      direct: 0.025
    }
  }
  // No government variant
};