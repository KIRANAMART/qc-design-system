/**
 * Formats money held in integer paise (backend rule: money is never a float) as Indian rupees,
 * with Indian digit grouping: 12345600 -> "₹1,23,456.00".
 */
const withPaise = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});
const wholeRupees = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0
});

export function formatINR(paise: number, options: { hidePaise?: boolean } = {}): string {
  if (!Number.isInteger(paise))
    throw new TypeError(`formatINR expects integer paise, got ${paise}`);
  return (options.hidePaise ? wholeRupees : withPaise).format(paise / 100);
}
