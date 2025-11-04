import { useNavigate } from 'react-router-dom'
import './Banner.css'

interface BannerProps {
  onPromocoesClick?: () => void
  onNovidadesClick?: () => void
}

function Banner({ onPromocoesClick, onNovidadesClick }: BannerProps) {
  const navigate = useNavigate()

  const handlePromocoes = () => {
    const produtosSection = document.getElementById('produtos')
    if (produtosSection) {
      produtosSection.scrollIntoView({ behavior: 'smooth' })
      // Simula clique na aba de promoções após um pequeno delay
      setTimeout(() => {
        if (onPromocoesClick) {
          onPromocoesClick()
        } else {
          const promoBtn = document.querySelector('.tab-btn:nth-child(4)') as HTMLButtonElement
          if (promoBtn) promoBtn.click()
        }
      }, 500)
    }
  }

  const handleNovidades = () => {
    const produtosSection = document.getElementById('produtos')
    if (produtosSection) {
      produtosSection.scrollIntoView({ behavior: 'smooth' })
      // Mostra todos os produtos (novidades)
      setTimeout(() => {
        if (onNovidadesClick) {
          onNovidadesClick()
        } else {
          const allBtn = document.querySelector('.tab-btn:nth-child(1)') as HTMLButtonElement
          if (allBtn) allBtn.click()
        }
      }, 500)
    }
  }

  return (
    <div className="banner-card">
      <h1 className="banner-title">OS MELHORES TÊNIS DO MUNDO!</h1>
      <p className="banner-description">
        Conheça os produtos da nossa loja e aproveite as promoções
      </p>
      <div className="banner-buttons">
        <button className="banner-btn promo-btn" onClick={handlePromocoes}>
          promoções
        </button>
        <button className="banner-btn novidades-btn" onClick={handleNovidades}>
          novidades
        </button>
      </div>
    </div>
  )
}

export default Banner

