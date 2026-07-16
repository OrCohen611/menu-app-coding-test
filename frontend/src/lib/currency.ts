/**
 * The backend stores price as an integer number of cents. These helpers convert
 * between that representation and the decimal dollar strings used in the UI.
 */

export function formatCurrency(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

export function dollarsToCents(dollars: string): number {
  const value = Number.parseFloat(dollars);
  if (Number.isNaN(value)) return NaN;
  return Math.round(value * 100);
}

export function centsToDollarsInput(cents: number): string {
  return (cents / 100).toFixed(2);
}
