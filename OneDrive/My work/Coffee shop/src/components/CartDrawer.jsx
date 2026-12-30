import { X, Minus, Plus, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'

export default function CartDrawer() {
  const { items, drawerOpen, setDrawerOpen, updateQuantity, removeItem, total } = useCartStore()
  return (
    <>
      {drawerOpen && <button className="drawer-backdrop" aria-label="Close cart" onClick={() => setDrawerOpen(false)} />}
      <aside className={drawerOpen ? 'cart-drawer open' : 'cart-drawer'} aria-label="Shopping cart">
        <div className="drawer-header"><h2>Your Cart</h2><button className="icon-button" onClick={() => setDrawerOpen(false)} aria-label="Close cart"><X /></button></div>
        <div className="drawer-items">
          {items.length === 0 ? <div className="empty-cart"><p>Your cart is waiting.</p><Link to="/menu" onClick={() => setDrawerOpen(false)} className="button primary">Explore Menu</Link></div> :
            items.map((item) => <div className="drawer-item" key={item.key}>
              <img src={item.image} alt="" />
              <div><Link to={`/product/${item.id}`} onClick={() => setDrawerOpen(false)}><h4>{item.name}</h4></Link><p>{item.size} · {item.temperature}</p><strong>৳{item.price * item.quantity}</strong><div className="quantity"><button onClick={() => updateQuantity(item.key, item.quantity - 1)}><Minus /></button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.key, item.quantity + 1)}><Plus /></button></div></div>
              <button className="remove" onClick={() => removeItem(item.key)} aria-label={`Remove ${item.name}`}><Trash2 /></button>
            </div>)
          }
        </div>
        {items.length > 0 && <div className="drawer-footer"><div><span>Subtotal</span><strong>৳{total()}</strong></div><Link to="/checkout" onClick={() => setDrawerOpen(false)} className="button primary">Proceed to Checkout</Link><Link to="/cart" onClick={() => setDrawerOpen(false)} className="text-link">View full cart</Link></div>}
      </aside>
    </>
  )
}
