export type Plan = {
  id: string
  label: string
  period: string
  price: number
}

export const PLANS: Plan[] = [
  { id: "15d", label: "15 Days", period: "for 15 days", price: 30 },
  { id: "1m", label: "1 Month", period: "per month", price: 50 },
  { id: "3m", label: "3 Months", period: "for 3 months", price: 130 },
  { id: "6m", label: "6 Months", period: "for 6 months", price: 280 },
  { id: "1y", label: "1 Year", period: "for 1 year", price: 500 },
  { id: "3y", label: "3 Years", period: "for 3 years", price: 1200 },
]

export type PaymentMethod = {
  id: string
  label: string
  address: string
  network: string
}

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: "binance",
    label: "Binance Pay",
    address: "872125461",
    network: "Binance Pay ID",
  },
  {
    id: "trc20",
    label: "TRC-20",
    address: "TXyZSxoNz6vVGHEqqubmfTvCJagKYYXizF",
    network: "USDT · Tron (TRC-20)",
  },
  {
    id: "ton",
    label: "Ton",
    address: "UQCS_-vwnyry0dvDy6G-h7LtyGHkt-kgsA2AassnrY2eUd6h",
    network: "The Open Network (TON)",
  },
  {
    id: "bep20",
    label: "BEP20",
    address: "0x192899e128fccbf8b2865010122cdcbb30a064bd",
    network: "USDT · BNB Smart Chain (BEP20)",
  },
]

export function generateOrderId(length = 10): string {
  const chars =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
  let result = ""
  const values = new Uint32Array(length)
  crypto.getRandomValues(values)
  for (let i = 0; i < length; i++) {
    result += chars[values[i] % chars.length]
  }
  return result
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}
