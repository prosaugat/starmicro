export const passengerBusRates = {
  private: {
    od: {
      base: 0.0125,
      fixedDeduction: (seats) => seats <= 18 ? 2000 : 2500,
      ageLoading: { '5-10': 0.10, '10+': 0.20 }
    },
    tp: {
      '<14': 6500,
      '15-18': 7500,
      '19-35': 9000,
      '>35': 10000
    },
    rsd: { vehicle: 0.0020, personal: 0.00025 },
    discounts: {
      ownGoodsCarrying: 0.25,
      direct: 0.025
    }
  },
  government: {
    od: {
      base: 0.0075,
      fixedDeduction: 2000,
      ageLoading: { '5-10': 0.10, '10+': 0.20 }
    },
    tp: {
      '<20': 5500,
      '>20': 8500
    },
    rsd: { vehicle: 0.0020, personal: 0.00025 }
  }
};