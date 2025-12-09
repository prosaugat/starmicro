// utils/helper.js
export const getAgeCategory = (manufactureYear) => {
  const currentYear = new Date().getFullYear();
  const age = currentYear - manufactureYear;

  if (age <= 5) return '0-5';
  if (age <= 10) return '5-10';
  return '10+';
};

export const applyDiscount = (amount, discountRate) => {
  return amount * (1 - discountRate);
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'NPR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};
export const applyVAT=(amount)=>amount*0.13;