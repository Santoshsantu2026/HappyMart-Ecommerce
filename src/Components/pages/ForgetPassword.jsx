import { useState } from 'react'
import { Link } from 'react-router-dom'

const ForgetPassword = () => {
  const [message, setMessage] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    setMessage('Password reset is not configured yet. Please contact your administrator.')
  }

  return (
    <main className="landing-page">
      <section className="container forget-container">
        <div className="formbox forget-formbox">
          <h2>Forgot password?</h2>
          <p>Enter the email address linked to your account.</p>
          <form onSubmit={handleSubmit}>
            <label htmlFor="reset-email">Email address</label>
            <input
              id="reset-email"
              type="email"
              placeholder="Enter your email address"
              autoComplete="email"
              required
            />
            <button type="submit">Send reset link</button>
          </form>
          {message && <p className="forget-message" role="status">{message}</p>}
          <Link className="back-to-login" to="/">Back to login</Link>
        </div>
      </section>
    </main>
  )
}

export default ForgetPassword
