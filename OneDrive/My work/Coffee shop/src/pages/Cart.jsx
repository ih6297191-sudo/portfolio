import { Minus, Plus, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
export default function Cart() {
  const { items, updateQuantity, removeItem, total } = useCartStore()
  return (
    <main className="page-main">
      <section className="page-hero compact"><p className="eyebrow">Your selections</p><h1>Shopping Cart</h1></section>
      <section className="cart-page">{items.length === 0 ? <div className="empty-cart"><h2>Your cart is empty</h2><p>Explore the menu and find a new favourite.</p><Link className="button primary" to="/menu">Browse Menu</Link></div> :
        <><div className="cart-lines">{items.map((item) => <article className="cart-line" key={item.key}><img src={item.image} alt={item.name} /><div><p className="eyebrow">{item.category}</p><Link to={`/product/${item.id}`}><h3>{item.name}</h3></Link><p>{item.size} · {item.temperature}</p></div><div className="quantity"><button onClick={() => updateQuantity(item.key, item.quantity - 1)}><Minus /></button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.key, item.quantity + 1)}><Plus /></button></div><strong>৳{item.price * item.quantity}</strong><button className="remove" onClick={() => removeItem(item.key)} aria-label={`Remove ${item.name}`}><Trash2 /></button></article>)}</div><aside className="order-summary"><h3>Order Summary</h3><div><span>Subtotal</span><strong>৳{total()}</strong></div><div><span>Delivery</span><strong>Calculated next</strong></div><hr /><div className="total"><span>Total</span><strong>৳{total()}</strong></div><Link className="button primary" to="/checkout">Continue to Checkout</Link></aside></>}
      </section>
    </main>
  )
}
