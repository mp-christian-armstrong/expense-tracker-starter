const compactCurrency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', trailingZeroDisplay: 'stripIfInteger' });
const fullCurrency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const shortDate = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

// Drops the cents from whole amounts: $1,200
export const formatAmount = (value) => compactCurrency.format(value);

// Always shows cents, so amounts line up in a column: $1,200.00
export const formatExactAmount = (value) => fullCurrency.format(value);

// The time suffix makes the YYYY-MM-DD string parse as local time, not UTC
export const formatDate = (date) => shortDate.format(new Date(`${date}T00:00`));
