export const goodsTruckRates = {
  private: {
    od: {
      base: 0.0125,
      fixedDeduction: (tons) => tons <= 3 ? 1500 : 3000,
      extraTonCharge: 500, // per ton above 3
      ageLoading: { '5-10': 0.10, '10+': 0.20 }
    },
    tp: {
      '<3': 6500,
      '>3': 10000
    },
    rsd: { vehicle: 0.0020, personal: 0.00025 },
    discounts: {
      ownGoodsCarrying: 0.25,
      direct: 0.025
    }
  }
  // No government variant (assumed)
};