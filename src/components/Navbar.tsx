import { Link } from 'react-router-dom'
import { useActiveRoute } from '../hooks/useActiveRoute'
import { useShop } from '../contexts/ShopContext'
import { NAV_ITEMS } from '../constants'
import { COMPANY_NAME } from '../constants'
import './Navbar.css'

function Navbar() {
  const { isActive } = useActiveRoute()
  const { getCartItemsCount, favorites } = useShop()
  const cartCount = getCartItemsCount()
  const favoritesCount = favorites.length

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          {COMPANY_NAME}
        </Link>
        <div className="nav-content">
          <ul className="nav-menu">
            {NAV_ITEMS.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`nav-link ${isActive(item.path) ? 'active' : ''}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          
          <div className="nav-actions">
            <Link to="/favoritos" className="nav-action-btn favorites-btn">
              <span className="nav-icon">❤️</span>
              <span className="nav-label">Favoritos</span>
              {favoritesCount > 0 && (
                <span className="nav-badge">{favoritesCount}</span>
              )}
            </Link>
            
            <Link to="/carrinho" className="nav-action-btn cart-btn">
              <span className="nav-icon">🛒</span>
              <span className="nav-label">Carrinho</span>
              {cartCount > 0 && (
                <span className="nav-badge">{cartCount}</span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
