/**
 * invoiceHelpers.js
 * Pure utility functions used across the invoice feature.
 */

/**
 * Creates a new blank line item with a unique id.
 * @returns {{ id: number, description: string, quantity: number, rate: number }}
 */
export function createLineItem() {
  return {
    id: Date.now() + Math.random(),
    description: '',
    quantity: 1,
    rate: 0,
  };
}

/**
 * Formats a numeric value based on the provided currency string.
 * @param {number} value
 * @param {string} currencyCode - e.g. 'USD - US Dollar'
 * @returns {string}
 */
export function formatCurrency(value, currencyCode = 'USD') {
  const code = currencyCode.substring(0, 3);
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: code,
  }).format(value || 0);
}

/**
 * Gets the currency symbol for the given currency code string.
 * @param {string} currencyCode - e.g. 'USD - US Dollar'
 * @returns {string}
 */
export function getCurrencySymbol(currencyCode = 'USD') {
  const code = currencyCode.substring(0, 3);
  const parts = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: code,
  }).formatToParts(0);
  const currencyPart = parts.find((part) => part.type === 'currency');
  return currencyPart ? currencyPart.value : '$';
}
