import { Link } from 'react-router-dom'
import { Plus, Heart } from 'lucide-react'
import { useCartStore } from '../store/cartStore'
import { useState } from 'react'

export default function ProductCard({ product }) {
  const addItem = useCartStore((state) => state.addItem)
  const setDrawerOpen = useCartStore((state) => state.setDrawerOpen)
  const [wish, setWish] = useState(() => JSON.parse(localStorage.getItem('brew-wishlist') || '[]').includes(product.id))
  const toggleWish = () => {
    const current = JSON.parse(localStorage.getItem('brew-wishlist') || '[]')
    const next = wish ? current.filter((id) => id !== product.id) : [...current, product.id]
    localStorage.setItem('brew-wishlist', JSON.stringify(next))
    setWish(!wish)
  }
  const add = () => { addItem(product); setDrawerOpen(true) }
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Link to={`/product/${product.id}`}><img src={product.image} alt={product.name} /></Link>
        {product.badge && <span className="badge">{product.badge}</span>}
        <button className={wish ? 'wishlist active' : 'wishlist'} aria-label={wish ? 'Remove from wishlist' : 'Add to wishlist'} onClick={toggleWish}><Heart size={18} fill={wish ? 'currentColor' : 'none'} /></button>
      </div>
      <div className="product-info">
        <p className="eyebrow">{product.category}</p>
        <Link to={`/product/${product.id}`}><h3>{product.name}</h3></Link>
        <p className="product-description">{product.description}</p>
        <div className="product-bottom"><strong>৳{product.price}</strong><button className="add-button" onClick={add} aria-label={`Add ${product.name} to cart`}><Plus size={16} /> <span>Add to Cart</span></button></div>
      </div>
    </article>
  )
}
