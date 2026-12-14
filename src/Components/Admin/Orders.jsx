import './Orders.css'

const Orders = () => {
  return (
    <main className="admin-orders">
      <header className="admin-orders-header">
        <p>HAPPYMART / ADMIN</p>
        <h1>Orders</h1>
        <span>Review customer orders and their status.</span>
      </header>

      <section className="admin-orders-empty" aria-live="polite">
        <h2>No orders to display</h2>
        <p>Order data has not been connected yet.</p>
      </section>
    </main>
  )
}

export default Orders
