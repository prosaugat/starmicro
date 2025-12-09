export const electricCarRates = {
  private: {
    od: {
      formula: (sumInsured) => {
        const first20Lakh = Math.min(sumInsured, 2000000);
        const above20Lakh = Math.max(0, sumInsured - 2000000);
        let baseRate, discount;
        if (sumInsured <= 2000000) {
          baseRate = 0.0063; discount = 3000;
        } else {
          baseRate = 0.0065; discount = 4000;
        }
        return first20Lakh * baseRate + above20Lakh * 0.0084 - discount;
      },
      ageLoading: { '10+': 0.10 },
      ncdExtended: true
    },
    tp: {
      '<20KW': 3000,
      '>20KW': 4000
    },
    rsd: { vehicle: 0.0015, personal: 0.00025 },
    discounts: { direct: 0.025 }
  }
  // No government variant
};