import { useNavigate } from 'react-router-dom'
import { useShop } from '../contexts/ShopContext'
import { PRODUCTS } from '../constants'
import './Favorites.css'

function Favorites() {
  const navigate = useNavigate()
  const { favorites, toggleFavorite, isFavorite, addToCart } = useShop()

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price)
  }

  const favoriteProducts = PRODUCTS.filter((product) =>
    favorites.includes(product.id)
  )

  const handleAddToCart = (e: React.MouseEvent, product: typeof PRODUCTS[0]) => {
    e.stopPropagation()
    addToCart(product)
  }

  const handleToggleFavorite = (e: React.MouseEvent, productId: number) => {
    e.stopPropagation()
    toggleFavorite(productId)
  }

  if (favoriteProducts.length === 0) {
    return (
      <div className="favorites-page">
        <div className="favorites-container">
          <div className="favorites-empty">
            <div className="empty-icon">❤️</div>
            <h2>Você ainda não tem favoritos</h2>
            <p>Adicione produtos aos seus favoritos para vê-los aqui</p>
            <button className="continue-shopping-btn" onClick={() => navigate('/')}>
              Ver Produtos
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="favorites-page">
      <div className="favorites-container">
        <div className="favorites-header">
          <h1>Meus Favoritos</h1>
          <p className="favorites-count">{favoriteProducts.length} produto(s) favoritado(s)</p>
        </div>

        <div className="favorites-grid">
          {favoriteProducts.map((product) => (
            <div
              key={product.id}
              className="favorite-card"
              onClick={() => navigate(`/produto/${product.id}`)}
            >
              <div className="favorite-image-container">
                <img
                  src={product.image}
                  alt={product.name}
                  className="favorite-image"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = `https://via.placeholder.com/400x400/646cff/ffffff?text=${encodeURIComponent(product.name)}`
                  }}
                />
                <span className="favorite-category">{product.category}</span>
                <button
                  className={`favorite-btn ${isFavorite(product.id) ? 'active' : ''}`}
                  onClick={(e) => handleToggleFavorite(e, product.id)}
                  aria-label="Remover dos favoritos"
                >
                  ❤️
                </button>
              </div>
              <div className="favorite-info">
                <h3 className="favorite-name">{product.name}</h3>
                <p className="favorite-description">{product.description}</p>
                <div className="favorite-footer">
                  <span className="favorite-price">{formatPrice(product.price)}</span>
                  <button
                    className="favorite-add-btn"
                    onClick={(e) => handleAddToCart(e, product)}
                  >
                    Adicionar ao Carrinho
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Favorites

