import { useNavigate } from 'react-router-dom'
import { useShop } from '../contexts/ShopContext'
import { PRODUCTS } from '../constants'
import './Cart.css'

function Cart() {
  const navigate = useNavigate()
  const { cart, removeFromCart, updateCartQuantity, getCartTotal, clearCart } = useShop()

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price)
  }

  const handleQuantityChange = (productId: number, delta: number) => {
    const item = cart.find((item) => item.id === productId)
    if (item) {
      updateCartQuantity(productId, item.quantity + delta)
    }
  }

  const handleRemoveItem = (productId: number) => {
    removeFromCart(productId)
  }

  const total = getCartTotal()

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-container">
          <div className="cart-empty">
            <div className="empty-icon">🛒</div>
            <h2>Seu carrinho está vazio</h2>
            <p>Adicione produtos ao carrinho para continuar suas compras</p>
            <button className="continue-shopping-btn" onClick={() => navigate('/')}>
              Continuar Comprando
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <div className="cart-container">
        <div className="cart-header">
          <h1>Meu Carrinho</h1>
          <button className="clear-cart-btn" onClick={clearCart}>
            Limpar Carrinho
          </button>
        </div>

        <div className="cart-content">
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-image">
                  <img
                    src={item.image}
                    alt={item.name}
                    onClick={() => navigate(`/produto/${item.id}`)}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = `https://via.placeholder.com/150x150/646cff/ffffff?text=${encodeURIComponent(item.name)}`
                    }}
                  />
                </div>

                <div className="cart-item-info">
                  <h3 className="cart-item-name" onClick={() => navigate(`/produto/${item.id}`)}>
                    {item.name}
                  </h3>
                  <p className="cart-item-category">{item.category}</p>
                  <p className="cart-item-price">{formatPrice(item.price)}</p>
                </div>

                <div className="cart-item-quantity">
                  <button
                    className="quantity-btn"
                    onClick={() => handleQuantityChange(item.id, -1)}
                    disabled={item.quantity <= 1}
                  >
                    −
                  </button>
                  <span className="quantity-value">{item.quantity}</span>
                  <button
                    className="quantity-btn"
                    onClick={() => handleQuantityChange(item.id, 1)}
                    disabled={item.quantity >= 10}
                  >
                    +
                  </button>
                </div>

                <div className="cart-item-total">
                  <span className="item-total-label">Subtotal</span>
                  <span className="item-total-value">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>

                <button
                  className="remove-item-btn"
                  onClick={() => handleRemoveItem(item.id)}
                  aria-label="Remover item"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="summary-card">
              <h2>Resumo do Pedido</h2>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>{formatPrice(total)}</span>
              </div>
              <div className="summary-row">
                <span>Frete</span>
                <span className={total >= 299 ? 'free-shipping' : ''}>
                  {total >= 299 ? 'Grátis' : formatPrice(29.90)}
                </span>
              </div>
              <div className="summary-divider"></div>
              <div className="summary-row total">
                <span>Total</span>
                <span>{formatPrice(total >= 299 ? total : total + 29.90)}</span>
              </div>
              {total < 299 && (
                <p className="shipping-message">
                  Adicione mais {formatPrice(299 - total)} para frete grátis!
                </p>
              )}
              <button className="checkout-btn">
                Finalizar Compra
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart

