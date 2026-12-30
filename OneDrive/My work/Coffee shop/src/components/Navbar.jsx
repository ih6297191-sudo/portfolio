import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ShoppingBag } from 'lucide-react'
import { useCartStore } from '../store/cartStore'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const items = useCartStore((state) => state.items)
  const setDrawerOpen = useCartStore((state) => state.setDrawerOpen)
  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  const links = [['Home','/'],['Menu','/menu'],['About','/about'],['Gallery','/gallery'],['Locations','/locations'],['Contact','/contact']]
  return (
    <header className={pathname === '/' ? 'navbar' : 'navbar navbar-solid'}>
      <Link className="brand" to="/" aria-label="Bean House home">
        <span className="brand-mark">BH</span>
        <span>BEAN HOUSE</span>
      </Link>
      <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
        {links.map(([label, path]) => <NavLink key={path} to={path} onClick={() => setOpen(false)}>{label}</NavLink>)}
      </nav>
      <div className="nav-actions">
        <button className="icon-button bag-button" aria-label={`Open cart, ${count} items`} onClick={() => setDrawerOpen(true)}>
          <ShoppingBag size={20} /><span>{count}</span>
        </button>
        <button className="icon-button menu-button" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
