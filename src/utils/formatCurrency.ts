/**
 * Formats a numeric amount into a consistent Indian Rupee (₹) currency string.
 * Uses the Indian numbering system (Lakhs and Crores).
 * 
 * @param amount - The number to format
 * @returns Formatted string (e.g., ₹1,24,500.00)
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};
