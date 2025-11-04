import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { PRODUCTS } from '../constants'
import { useShop } from '../contexts/ShopContext'
import { Product } from '../types'
import './ProductDetails.css'

function ProductDetails() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { addToCart, toggleFavorite, isFavorite } = useShop()
  
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState<number | null>(null)
  const [selectedColor, setSelectedColor] = useState<string>('Preto')
  const [product, setProduct] = useState<Product | undefined>(
    PRODUCTS.find((p) => p.id === Number(id))
  )

  useEffect(() => {
    const foundProduct = PRODUCTS.find((p) => p.id === Number(id))
    setProduct(foundProduct)
    
    if (!foundProduct) {
      navigate('/')
    }
  }, [id, navigate])

  if (!product) {
    return null
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price)
  }

  const originalPrice = product.price * 1.3
  const discount = Math.round((1 - product.price / originalPrice) * 100)
  const installmentValue = product.price / 5

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Por favor, selecione um tamanho')
      return
    }
    addToCart(product, quantity)
  }

  const handleBuyNow = () => {
    if (!selectedSize) {
      alert('Por favor, selecione um tamanho')
      return
    }
    addToCart(product, quantity)
    navigate('/carrinho')
  }

  const handleQuantityChange = (delta: number) => {
    setQuantity((prev) => Math.max(1, Math.min(10, prev + delta)))
  }

  const productImages = [
    product.image,
    product.image,
    product.image,
  ]

  const isFav = isFavorite(product.id)
  const colors = ['Preto', 'Branco', 'Cinza']
  const sizes = [36, 37, 38, 39, 40, 41, 42, 43, 44]
  const relatedProducts = PRODUCTS.filter(p => p.id !== product.id).slice(0, 3)

  return (
    <div className="product-details-page">
      <div className="product-details-container">
        {/* Botão Voltar */}
        <button className="back-button" onClick={() => navigate(-1)}>
          ← Voltar
        </button>

        <div className="product-details-content">
          {/* Galeria de Imagens */}
          <div className="product-images-section">
            <div className="thumbnails-column">
              {productImages.map((img, index) => (
                <button
                  key={index}
                  className={`thumbnail-btn ${selectedImage === index ? 'active' : ''}`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img 
                    src={img} 
                    alt={`Vista ${index + 1}`}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = `https://via.placeholder.com/100x100/646cff/ffffff?text=${index + 1}`
                    }}
                  />
                </button>
              ))}
            </div>
            
            <div className="main-image-container">
              <img
                src={productImages[selectedImage]}
                alt={product.name}
                className="main-product-image"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.src = `https://via.placeholder.com/600x600/646cff/ffffff?text=${encodeURIComponent(product.name)}`
                }}
              />
              <button
                className={`favorite-button ${isFav ? 'active' : ''}`}
                onClick={() => toggleFavorite(product.id)}
                aria-label="Favoritar"
              >
                {isFav ? '❤️' : '🤍'}
              </button>
            </div>
          </div>

          {/* Informações do Produto */}
          <div className="product-info-section">
            <div className="product-header">
              <span className="product-category-badge">{product.category}</span>
              <h1 className="product-title">{product.name}</h1>
              <p className="product-description">{product.description}</p>
            </div>

            <div className="product-price-section">
              <div className="price-row">
                <span className="original-price">{formatPrice(originalPrice)}</span>
                <span className="current-price">{formatPrice(product.price)}</span>
                <span className="discount-badge">{discount}% OFF</span>
              </div>
              <p className="installment-text">5x {formatPrice(installmentValue)} sem juros</p>
            </div>

            {/* Seletor de Cor */}
            <div className="product-selector">
              <label className="selector-label">Cor</label>
              <div className="color-options">
                {colors.map((color) => (
                  <button
                    key={color}
                    className={`color-btn ${selectedColor === color ? 'selected' : ''}`}
                    onClick={() => setSelectedColor(color)}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Seletor de Tamanho */}
            <div className="product-selector">
              <label className="selector-label">Tamanho</label>
              <div className="size-options">
                {sizes.map((size) => (
                  <button
                    key={size}
                    className={`size-btn ${selectedSize === size ? 'selected' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantidade */}
            <div className="product-quantity">
              <label className="quantity-label">Quantidade</label>
              <div className="quantity-controls">
                <button
                  className="quantity-btn"
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                >
                  −
                </button>
                <span className="quantity-value">{quantity}</span>
                <button
                  className="quantity-btn"
                  onClick={() => handleQuantityChange(1)}
                  disabled={quantity >= 10}
                >
                  +
                </button>
              </div>
            </div>

            {/* Botões de Ação */}
            <div className="product-actions">
              <button className="buy-now-btn" onClick={handleBuyNow}>
                Comprar agora
              </button>
              <button className="add-to-cart-btn" onClick={handleAddToCart}>
                🛒 Adicionar ao Carrinho
              </button>
            </div>

            {/* Informações Adicionais */}
            <div className="product-features">
              <div className="feature-item">
                <span className="feature-icon">🚚</span>
                <div className="feature-text">
                  <strong>Frete Grátis</strong>
                  <p>Para compras acima de R$ 299</p>
                </div>
              </div>
              <div className="feature-item">
                <span className="feature-icon">↩️</span>
                <div className="feature-text">
                  <strong>Troca Grátis</strong>
                  <p>Até 30 dias após a compra</p>
                </div>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🛡️</span>
                <div className="feature-text">
                  <strong>Garantia</strong>
                  <p>1 ano de garantia do fabricante</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Produtos Relacionados */}
        <div className="related-products-section">
          <h2 className="related-title">Produtos relacionados</h2>
          <div className="related-products-grid">
            {relatedProducts.map((relatedProduct) => (
              <div
                key={relatedProduct.id}
                className="related-product-card"
                onClick={() => navigate(`/produto/${relatedProduct.id}`)}
              >
                <div className="related-product-image">
                  <img
                    src={relatedProduct.image}
                    alt={relatedProduct.name}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = `https://via.placeholder.com/200x200/646cff/ffffff?text=${encodeURIComponent(relatedProduct.name)}`
                    }}
                  />
                </div>
                <div className="related-product-info">
                  <h3 className="related-product-name">{relatedProduct.name}</h3>
                  <div className="related-pricing">
                    <span className="related-original-price">{formatPrice(relatedProduct.price * 1.3)}</span>
                    <span className="related-current-price">{formatPrice(relatedProduct.price)}</span>
                    <span className="related-discount">{discount}% OFF</span>
                  </div>
                  <p className="related-installment">
                    5x {formatPrice(relatedProduct.price / 5)} sem juros
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
