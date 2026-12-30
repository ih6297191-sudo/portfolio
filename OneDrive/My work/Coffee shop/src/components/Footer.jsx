import { Link } from 'react-router-dom'
import SocialLinks from './SocialLinks'
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div><Link className="brand footer-brand" to="/"><span className="brand-mark">BH</span><span>BEAN HOUSE</span></Link><p>Specialty coffee, crafted slowly and shared warmly.</p></div>
        <div><h4>Explore</h4><Link to="/menu">Our Menu</Link><Link to="/about">Our Story</Link><Link to="/gallery">Gallery</Link></div>
        <div><h4>Visit</h4><Link to="/locations">Locations</Link><Link to="/contact">Contact</Link><Link to="/cart">Your Cart</Link></div>
        <div><h4>Follow</h4><SocialLinks /></div>
      </div>
      <div className="footer-bottom"><span>© 2026 BEAN HOUSE</span><span>Developed by <a href="https://ih6297191-sudo.github.io/portfolio/" target="_blank" rel="noreferrer">TEAM ISMAIL</a></span></div>
    </footer>
  )
}
