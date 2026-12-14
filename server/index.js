import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import { randomUUID } from 'node:crypto'
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import Razorpay from 'razorpay'
import {
  calculateCartAmountInPaise,
  isValidPaymentSignature,
} from './payment-utils.js'

dotenv.config()

const serverDirectory = dirname(fileURLToPath(import.meta.url))
const orderStorePath = join(serverDirectory, 'data', 'payment-orders.json')
const port = Number(process.env.PORT || 5000)
const jsonServerUrl = (process.env.JSON_SERVER_URL || 'http://localhost:4000').replace(/\/$/, '')
const allowedOrigin = process.env.FRONTEND_ORIGIN || 'http://localhost:5173'

let storeQueue = Promise.resolve()

const readOrderStore = async () => {
  try {
    return JSON.parse(await readFile(orderStorePath, 'utf8'))
  } catch (error) {
    if (error.code === 'ENOENT') return {}
    throw error
  }
}

const updateOrderStore = (update) => {
  const operation = storeQueue.then(async () => {
    const orders = await readOrderStore()
    const result = await update(orders)
    await mkdir(dirname(orderStorePath), { recursive: true })
    const temporaryPath = `${orderStorePath}.${process.pid}.${randomUUID()}.tmp`
    await writeFile(temporaryPath, JSON.stringify(orders, null, 2), 'utf8')
    await rename(temporaryPath, orderStorePath)
    return result
  })

  storeQueue = operation.catch(() => {})
  return operation
}

const getOrderRecord = async (orderId) => {
  await storeQueue
  const orders = await readOrderStore()
  return orders[orderId]
}

const requestJson = async (url, options) => {
  const response = await fetch(url, options)
  if (!response.ok) {
    throw new Error(`Request to ${url} failed with status ${response.status}.`)
  }
  return response.status === 204 ? null : response.json()
}

const loadCart = async () => {
  const entries = await requestJson(`${jsonServerUrl}/carts`)
  if (!Array.isArray(entries) || entries.length === 0) {
    throw new Error('The cart is empty.')
  }

  const products = await Promise.all(
    entries.map((entry) =>
      requestJson(`${jsonServerUrl}/products/${encodeURIComponent(entry.productId)}`),
    ),
  )
  const cartEntryIds = entries.map((entry) => entry.id)

  if (cartEntryIds.some((id) => typeof id !== 'string' || id.length === 0)) {
    throw new Error('The cart contains an invalid entry.')
  }

  return { products, cartEntryIds }
}

const removePurchasedCartEntries = async (cartEntryIds) => {
  for (const cartEntryId of cartEntryIds) {
    const response = await fetch(
      `${jsonServerUrl}/carts/${encodeURIComponent(cartEntryId)}`,
      { method: 'DELETE' },
    )
    if (!response.ok && response.status !== 404) {
      throw new Error(`Could not clear purchased cart entry ${cartEntryId}.`)
    }
  }
}

const createApp = () => {
  const app = express()
  const keyId = process.env.RAZORPAY_KEY_ID
  const keySecret = process.env.RAZORPAY_KEY_SECRET
  const razorpay = keyId && keySecret
    ? new Razorpay({ key_id: keyId, key_secret: keySecret })
    : null

  app.use(cors({ origin: allowedOrigin }))
  app.use(express.json({ limit: '10kb' }))

  app.get('/api/health', (_request, response) => {
    response.json({ ok: true, paymentsConfigured: Boolean(razorpay) })
  })

  app.post('/api/payments/orders', async (_request, response) => {
    if (!razorpay) {
      response.status(503).json({
        message: 'Payment service is not configured. Add Razorpay test keys to the server environment.',
      })
      return
    }

    try {
      const { products, cartEntryIds } = await loadCart()
      const amount = calculateCartAmountInPaise(products)
      const order = await razorpay.orders.create({
        amount,
        currency: 'INR',
        receipt: `hm_${randomUUID().replace(/-/g, '')}`,
      })

      await updateOrderStore((orders) => {
        orders[order.id] = {
          amount,
          cartEntryIds,
          status: 'created',
        }
      })

      response.status(201).json({
        id: order.id,
        amount: order.amount,
        currency: order.currency,
        keyId,
      })
    } catch (error) {
      console.error('Payment order creation failed:', error)
      response.status(502).json({
        message: 'Could not prepare a secure payment. Check that the cart service and Razorpay test keys are configured.',
      })
    }
  })

  app.post('/api/payments/verify', async (request, response) => {
    if (!razorpay) {
      response.status(503).json({ message: 'Payment service is not configured.' })
      return
    }

    const {
      razorpay_order_id: orderId,
      razorpay_payment_id: paymentId,
      razorpay_signature: signature,
    } = request.body || {}

    if (
      typeof orderId !== 'string' ||
      typeof paymentId !== 'string' ||
      typeof signature !== 'string'
    ) {
      response.status(400).json({ message: 'Payment verification details are incomplete.' })
      return
    }

    try {
      const orderRecord = await getOrderRecord(orderId)
      if (!orderRecord) {
        response.status(404).json({ message: 'The payment order could not be found.' })
        return
      }

      if (orderRecord.status === 'paid') {
        response.json({
          success: true,
          clearedCartEntryIds: orderRecord.cartEntryIds,
        })
        return
      }

      if (!isValidPaymentSignature(orderId, paymentId, signature, keySecret)) {
        response.status(400).json({ message: 'The payment signature is invalid.' })
        return
      }

      const [providerOrder, providerPayment] = await Promise.all([
        razorpay.orders.fetch(orderId),
        razorpay.payments.fetch(paymentId),
      ])

      if (
        providerOrder.id !== orderId ||
        providerOrder.amount !== orderRecord.amount ||
        providerOrder.currency !== 'INR' ||
        providerPayment.order_id !== orderId ||
        providerPayment.amount !== orderRecord.amount ||
        providerPayment.currency !== 'INR'
      ) {
        response.status(400).json({ message: 'Payment details do not match this order.' })
        return
      }

      let verifiedPayment = providerPayment
      if (verifiedPayment.status === 'authorized') {
        verifiedPayment = await razorpay.payments.capture(
          paymentId,
          verifiedPayment.amount,
          verifiedPayment.currency,
        )
      }
      if (verifiedPayment.status !== 'captured') {
        response.status(409).json({
          message: 'The payment has not been captured. Please contact support before retrying.',
        })
        return
      }

      await removePurchasedCartEntries(orderRecord.cartEntryIds)
      await updateOrderStore((orders) => {
        if (orders[orderId]) {
          orders[orderId].status = 'paid'
          orders[orderId].paymentId = paymentId
          orders[orderId].paidAt = new Date().toISOString()
        }
      })

      response.json({
        success: true,
        clearedCartEntryIds: orderRecord.cartEntryIds,
      })
    } catch (error) {
      console.error('Payment verification failed:', error)
      response.status(502).json({
        message: 'Could not confirm payment right now. Please contact support before retrying.',
      })
    }
  })

  return app
}

const app = createApp()
app.listen(port, () => {
  console.log(`Happy Mart payment API listening on http://localhost:${port}`)
  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    console.warn('Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env to enable test checkout.')
  }
})
