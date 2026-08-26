export function formatCents(cents: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(cents / 100)
}

export function isPositiveWholeNumber(value: number): boolean {
  return Number.isInteger(value) && value > 0
}
