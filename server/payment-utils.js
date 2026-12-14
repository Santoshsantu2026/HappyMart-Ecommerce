import { createHmac, timingSafeEqual } from 'node:crypto'

const RUPEES_PER_PRODUCT_PRICE_UNIT = 92.65

export const calculateCartAmountInPaise = (products) => {
  if (!Array.isArray(products) || products.length === 0) {
    throw new Error('The cart is empty.')
  }

  const amountInRupees = products.reduce((total, product) => {
    const price = Number(product.price)
    if (!Number.isFinite(price) || price < 0) {
      throw new Error('A cart item has an invalid price.')
    }

    return total + Math.floor(price * RUPEES_PER_PRODUCT_PRICE_UNIT)
  }, 0)

  if (amountInRupees <= 0) {
    throw new Error('The order amount must be greater than zero.')
  }

  return amountInRupees * 100
}

export const isValidPaymentSignature = (orderId, paymentId, signature, secret) => {
  if (
    typeof orderId !== 'string' ||
    typeof paymentId !== 'string' ||
    typeof signature !== 'string' ||
    !/^[a-f0-9]{64}$/i.test(signature)
  ) {
    return false
  }

  const expected = createHmac('sha256', secret)
    .update(`${orderId}|${paymentId}`)
    .digest()
  const received = Buffer.from(signature, 'hex')

  return received.length === expected.length && timingSafeEqual(received, expected)
}
