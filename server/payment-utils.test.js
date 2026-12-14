import assert from 'node:assert/strict'
import { createHmac } from 'node:crypto'
import test from 'node:test'
import {
  calculateCartAmountInPaise,
  isValidPaymentSignature,
} from './payment-utils.js'

test('calculates the payment amount using the cart display price rounding', () => {
  const amount = calculateCartAmountInPaise([{ price: 22.3 }, { price: 109.95 }])
  const expectedRupees = Math.floor(22.3 * 92.65) + Math.floor(109.95 * 92.65)

  assert.equal(amount, expectedRupees * 100)
})

test('rejects empty carts and invalid product prices', () => {
  assert.throws(() => calculateCartAmountInPaise([]), /cart is empty/i)
  assert.throws(() => calculateCartAmountInPaise([{ price: -1 }]), /invalid price/i)
})

test('validates the Razorpay payment signature and rejects a modified signature', () => {
  const secret = 'test-secret'
  const signature = createHmac('sha256', secret)
    .update('order_test|payment_test')
    .digest('hex')

  assert.equal(
    isValidPaymentSignature('order_test', 'payment_test', signature, secret),
    true,
  )
  assert.equal(
    isValidPaymentSignature('order_test', 'payment_test', `${signature.slice(0, -1)}0`, secret),
    false,
  )
  assert.equal(isValidPaymentSignature('order_test', 'payment_test', 'not-a-signature', secret), false)
})
