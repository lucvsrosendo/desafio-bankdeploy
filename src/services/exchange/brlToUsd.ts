/** Taxa: quantos USD por 1 BRL (API Frankfurter). */
export async function fetchBrlToUsdRate(): Promise<number | null> {
  try {
    const res = await fetch(
      'https://api.frankfurter.app/latest?from=BRL&to=USD',
    )
    if (!res.ok) return null
    const data = (await res.json()) as { rates?: { USD?: number } }
    const rate = data.rates?.USD
    return typeof rate === 'number' ? rate : null
  } catch {
    return null
  }
}

export function formatUsd(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value)
}
