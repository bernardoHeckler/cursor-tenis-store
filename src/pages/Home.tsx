import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PRODUCTS } from '../constants'
import { Product } from '../types'
import { useShop } from '../contexts/ShopContext'
import Banner from '../components/Banner'
import './Home.css'

function Home() {
  const navigate = useNavigate()
  const { addToCart, isFavorite, toggleFavorite } = useShop()
  const [activeTab, setActiveTab] = useState<'all' | 'corrida' | 'casual' | 'promocoes'>('all')

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price)
  }

  const handleProductClick = (productId: number) => {
    navigate(`/produto/${productId}`)
  }

  const handleAddToCart = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation()
    addToCart(product)
  }

  const handleToggleFavorite = (e: React.MouseEvent, productId: number) => {
    e.stopPropagation()
    toggleFavorite(productId)
  }

  // Filtrar produtos por categoria
  const getFilteredProducts = () => {
    if (activeTab === 'all') return PRODUCTS
    if (activeTab === 'promocoes') {
      // Produtos com desconto (preço menor que 500)
      return PRODUCTS.filter(p => p.price < 500)
    }
    return PRODUCTS.filter(p => p.category.toLowerCase() === activeTab)
  }

  const filteredProducts = getFilteredProducts()

  // Produtos em destaque (os 3 primeiros)
  const featuredProducts = PRODUCTS.slice(0, 3)

  // Produtos em promoção
  const promoProducts = PRODUCTS.filter(p => p.price < 500)

  return (
    <div className="page home-page">
      {/* Banner Hero */}
      <div className="hero-banner">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="gradient-text">Tênis Store</span>
            </h1>
            <h2 className="hero-subtitle">Sua Loja de Tênis Esportivos</h2>
            <p className="hero-description">
              Encontre os melhores tênis esportivos com qualidade premium e tecnologia de ponta.
              Seja para corrida, caminhada ou estilo, temos o par perfeito para você!
            </p>
            <div className="hero-buttons">
              <button 
                className="hero-btn primary"
                onClick={() => document.getElementById('produtos')?.scrollIntoView({ behavior: 'smooth' })}
              >
                🛍️ Ver Produtos
              </button>
              <button 
                className="hero-btn secondary"
                onClick={() => navigate('/sobre')}
              >
                📖 Sobre Nós
              </button>
            </div>
          </div>
          <div className="hero-image">
            <img 
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop" 
              alt="Tênis esportivos"
              className="hero-img"
            />
          </div>
        </div>
      </div>

      {/* Banner Component */}
      <Banner 
        onPromocoesClick={() => setActiveTab('promocoes')}
        onNovidadesClick={() => setActiveTab('all')}
      />

      {/* Promoção em Destaque */}
      {promoProducts.length > 0 && (
        <div className="promo-section">
          <div className="promo-content">
            <div className="promo-badge">🔥 OFERTA ESPECIAL</div>
            <h2 className="promo-title">Promoções Imperdíveis!</h2>
            <p className="promo-text">Aproveite nossos melhores preços em tênis selecionados</p>
            <button 
              className="promo-btn"
              onClick={() => setActiveTab('promocoes')}
            >
              Ver Ofertas
            </button>
          </div>
        </div>
      )}

      {/* Produtos em Destaque */}
      <div className="featured-section">
        <div className="section-header">
          <h2 className="section-title">⭐ Produtos em Destaque</h2>
          <p className="section-subtitle">Os mais populares da nossa loja</p>
        </div>
        <div className="featured-grid">
          {featuredProducts.map((product: Product) => (
            <div 
              key={product.id} 
              className="featured-card"
              onClick={() => handleProductClick(product.id)}
            >
              <div className="featured-badge">⭐ Destaque</div>
              <div className="product-image-container">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="product-image"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = `https://via.placeholder.com/400x400/646cff/ffffff?text=${encodeURIComponent(product.name)}`
                  }}
                />
                <span className="product-category">{product.category}</span>
                <button
                  className={`product-favorite-btn ${isFavorite(product.id) ? 'active' : ''}`}
                  onClick={(e) => handleToggleFavorite(e, product.id)}
                  aria-label="Favoritar"
                >
                  {isFavorite(product.id) ? '❤️' : '🤍'}
                </button>
              </div>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-footer">
                  <span className="product-price">{formatPrice(product.price)}</span>
                  <button 
                    className="product-button"
                    onClick={(e) => handleAddToCart(e, product)}
                  >
                    Comprar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Abas de Categorias */}
      <div id="produtos" className="products-section">
        <div className="section-header">
          <h2 className="section-title">Nossos Produtos</h2>
          <p className="section-subtitle">Encontre o tênis perfeito para você</p>
        </div>

        {/* Tabs */}
        <div className="tabs-container">
          <button
            className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            🏠 Todos
          </button>
          <button
            className={`tab-btn ${activeTab === 'corrida' ? 'active' : ''}`}
            onClick={() => setActiveTab('corrida')}
          >
            🏃 Corrida
          </button>
          <button
            className={`tab-btn ${activeTab === 'casual' ? 'active' : ''}`}
            onClick={() => setActiveTab('casual')}
          >
            👟 Casual
          </button>
          <button
            className={`tab-btn ${activeTab === 'promocoes' ? 'active' : ''}`}
            onClick={() => setActiveTab('promocoes')}
          >
            🔥 Promoções
          </button>
        </div>

        {/* Grid de Produtos */}
        <div className="products-grid">
          {filteredProducts.map((product: Product) => (
            <div 
              key={product.id} 
              className="product-card"
              onClick={() => handleProductClick(product.id)}
            >
              {product.price < 500 && (
                <div className="discount-badge">-{Math.round((1 - product.price / 600) * 100)}%</div>
              )}
              <div className="product-image-container">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="product-image"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = `https://via.placeholder.com/400x400/646cff/ffffff?text=${encodeURIComponent(product.name)}`
                  }}
                />
                <span className="product-category">{product.category}</span>
                <button
                  className={`product-favorite-btn ${isFavorite(product.id) ? 'active' : ''}`}
                  onClick={(e) => handleToggleFavorite(e, product.id)}
                  aria-label="Favoritar"
                >
                  {isFavorite(product.id) ? '❤️' : '🤍'}
                </button>
              </div>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-footer">
                  <span className="product-price">{formatPrice(product.price)}</span>
                  <button 
                    className="product-button"
                    onClick={(e) => handleAddToCart(e, product)}
                  >
                    Comprar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="empty-state">
            <p>Nenhum produto encontrado nesta categoria.</p>
          </div>
        )}
      </div>

      {/* CTA Final */}
      <div className="cta-section">
        <h2>Não encontrou o que procura?</h2>
        <p>Entre em contato conosco e descubra como podemos ajudar você!</p>
        <button 
          className="cta-btn"
          onClick={() => navigate('/contato')}
        >
          Entre em Contato
        </button>
      </div>
    </div>
  )
}

export default Home
