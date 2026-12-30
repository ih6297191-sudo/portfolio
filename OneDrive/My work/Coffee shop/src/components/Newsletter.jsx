import { useState } from 'react'
export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const submit = (event) => {
    event.preventDefault()
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setMessage('Please enter a valid email.'); return }
    setMessage('Welcome to the Bean House journal.')
    setEmail('')
  }
  return (
    <section className="newsletter">
      <div><p className="eyebrow">From our table</p><h2>Notes on coffee.</h2></div>
      <form onSubmit={submit}>
        <label className="sr-only" htmlFor="newsletter-email">Email address</label>
        <input id="newsletter-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" />
        <button type="submit">Subscribe</button>
        {message && <p className="newsletter-message">{message}</p>}
      </form>
    </section>
  )
}
