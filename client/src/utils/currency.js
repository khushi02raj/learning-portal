const rupeeFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

// Rounding is needed because 19.99 * 100 is 1998.9999999999998.
export const rupeesToPaise = (rupees) => Math.round(Number(rupees) * 100);

export const paiseToRupees = (paise) => paise / 100;

export const formatPaise = (paise) =>
  paise === 0 ? "Free" : rupeeFormatter.format(paiseToRupees(paise));
