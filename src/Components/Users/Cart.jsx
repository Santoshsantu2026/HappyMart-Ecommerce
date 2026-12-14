import axios from 'axios'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import './Cart.css'

const PAYMENT_API_URL = `${import.meta.env.VITE_PAYMENT_API_URL || 'http://localhost:5000/api'}/payments`
const RAZORPAY_CHECKOUT_URL = 'https://checkout.razorpay.com/v1/checkout.js'

const loadRazorpayCheckout = () =>
  new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true)
      return
    }

    const script = document.createElement('script')
    script.src = RAZORPAY_CHECKOUT_URL
    script.onload = () => resolve(true)
    script.onerror = () => {
      script.remove()
      resolve(false)
    }
    document.body.appendChild(script)
  })

const loadCartItems = async () => {
  const { data: cartEntries } = await axios.get('http://localhost:4000/carts')
  return Promise.all(
    cartEntries.map(async (entry) => {
      const { data: product } = await axios.get(
        `http://localhost:4000/products/${entry.productId}`,
      )
      return { ...product, cartEntryId: entry.id }
    }),
  )
}

const Cart = () => {
  const [cartItems, setCartItems] = useState([])
  const [removingId, setRemovingId] = useState(null)
  const [isPaying, setIsPaying] = useState(false)

  const fetchCart = async () => {
    try {
      setCartItems(await loadCartItems())
    } catch (error) {
      console.error('Failed to load cart', error)
      toast.error('Could not load your cart. Please try again.')
    }
  }

  useEffect(() => {
    loadCartItems()
      .then(setCartItems)
      .catch((error) => {
        console.error('Failed to load cart', error)
        toast.error('Could not load your cart. Please try again.')
      })
  }, [])

  const handleRemove = async (cartEntryId) => {
    setRemovingId(cartEntryId)
    try {
      await axios.delete(`http://localhost:4000/carts/${cartEntryId}`)
      setCartItems((currentItems) => currentItems.filter((item) => item.cartEntryId !== cartEntryId))
      toast.success('Removed from your cart')
    } catch (error) {
      console.error('Failed to remove cart item', error)
      toast.error('Could not remove this item. Please try again.')
    } finally {
      setRemovingId(null)
    }
  }

  const handlePayment = async () => {
    setIsPaying(true)
    let verificationStarted = false

    try {
      const { data: order } = await axios.post(`${PAYMENT_API_URL}/orders`)
      const checkoutLoaded = await loadRazorpayCheckout()

      if (!checkoutLoaded) {
        throw new Error('Razorpay Checkout could not be loaded. Check your connection and try again.')
      }

      if (order.amount !== subtotal * 100) {
        await fetchCart()
        throw new Error('Your cart total changed. Please review the updated cart and try again.')
      }

      const checkout = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: 'Happy Mart',
        description: 'Your Happy Mart order',
        order_id: order.id,
        handler: async (paymentResponse) => {
          verificationStarted = true
          try {
            const { data: verification } = await axios.post(`${PAYMENT_API_URL}/verify`, {
              razorpay_order_id: paymentResponse.razorpay_order_id,
              razorpay_payment_id: paymentResponse.razorpay_payment_id,
              razorpay_signature: paymentResponse.razorpay_signature,
            })
            const clearedCartEntryIds = new Set(verification.clearedCartEntryIds)
            setCartItems((currentItems) =>
              currentItems.filter((item) => !clearedCartEntryIds.has(item.cartEntryId)),
            )
            toast.success('Payment successful! Your order is confirmed.')
          } catch (error) {
            console.error('Payment verification failed', error)
            toast.error(
              error.response?.data?.message ||
                'Payment was submitted but could not be verified. Please contact support before trying again.',
              { autoClose: 5000 },
            )
          } finally {
            setIsPaying(false)
          }
        },
        modal: {
          ondismiss: () => {
            if (!verificationStarted) setIsPaying(false)
          },
        },
        theme: { color: '#31594a' },
      })

      checkout.on('payment.failed', () => {
        setIsPaying(false)
        toast.error('Payment was not completed. You can try again.')
      })
      checkout.open()
    } catch (error) {
      console.error('Could not start payment', error)
      toast.error(
        error.response?.data?.message || error.message || 'Could not start payment. Please try again.',
      )
      setIsPaying(false)
    }
  }

  const subtotal = cartItems.reduce(
    (total, item) => total + Math.floor(item.price * 92.65),
    0,
  )

  return (
    <main className="cart-page">
      <div className="cart-shell">
        <header className="cart-heading">
          <p className="cart-eyebrow"><span /> YOUR HAPPY MART BAG</p>
          <h1>Your cart</h1>
          <p>All the little things you love, together in one place.</p>
        </header>

        {cartItems.length === 0 ? (
          <section className="cart-empty" aria-labelledby="cart-empty-title">
            <div className="cart-illustration" aria-hidden="true">
              <span className="cart-illustration-orbit cart-illustration-orbit-one" />
              <span className="cart-illustration-orbit cart-illustration-orbit-two" />
              <span className="cart-spark cart-spark-one">✦</span>
              <span className="cart-spark cart-spark-two">✳</span>
              <div className="cart-bag">
                <span className="cart-bag-handle" />
                <span className="cart-bag-mark">h.</span>
                <span className="cart-bag-heart">♡</span>
              </div>
            </div>

            <div className="cart-empty-content">
              <p className="cart-empty-kicker">NOTHING IN YOUR BAG JUST YET</p>
              <h2 id="cart-empty-title">There's room for something lovely.</h2>
              <p className="cart-empty-description">
                Browse our collection and find a few everyday favorites to make
                your day a little brighter.
              </p>
              <Link className="cart-browse-button" to="/userportal/products">
                Browse products <span aria-hidden="true">→</span>
              </Link>
              <p className="cart-footnote">Take your time. Your next happy find is waiting.</p>
            </div>
          </section>
        ) : (
          <section className="cart-filled">
            <div className="cart-items" aria-label="Items in your cart">
              {cartItems.map((item) => (
                <article className="cart-item" key={item.cartEntryId}>
                  <div className="cart-item-image">
                    <img src={item.image} alt={item.title} />
                  </div>
                  <div className="cart-item-details">
                    <p className="cart-item-category">{item.category}</p>
                    <h2>{item.title}</h2>
                    <p className="cart-item-price">₹{Math.floor(item.price * 92.65)}.00</p>
                  </div>
                  <button
                    className="cart-remove-button"
                    type="button"
                    aria-label={`Remove ${item.title} from cart`}
                    disabled={removingId === item.cartEntryId}
                    onClick={() => handleRemove(item.cartEntryId)}
                  >
                    {removingId === item.cartEntryId ? 'Removing...' : 'Remove'}
                  </button>
                </article>
              ))}
            </div>

            <aside className="cart-summary">
              <h2>Order summary</h2>
              <div className="cart-summary-row">
                <span>Items</span>
                <span>{cartItems.length}</span>
              </div>
              <div className="cart-summary-row cart-summary-total">
                <span>Subtotal</span>
                <span>₹{subtotal}.00</span>
              </div>
              <div className="cart-payment-methods">
                <p>Choose how to pay</p>
                <ul aria-label="Available payment methods">
                  <li>UPI</li>
                  <li>Debit / Credit cards</li>
                  <li>Netbanking</li>
                  <li>Wallets</li>
                </ul>
                <span>Secure checkout powered by Razorpay</span>
              </div>
              <button
                className="cart-browse-button cart-pay-button"
                type="button"
                disabled={isPaying || cartItems.length === 0}
                onClick={handlePayment}
              >
                {isPaying ? 'Preparing secure checkout...' : `Pay ₹${subtotal}.00`}
                {!isPaying && <span aria-hidden="true">→</span>}
              </button>
              <Link className="cart-browse-button" to="/userportal/products">
                Continue shopping <span aria-hidden="true">→</span>
              </Link>
            </aside>
          </section>
        )}
      </div>
    </main>
  )
}

export default Cart
