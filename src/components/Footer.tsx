import { COMPANY_NAME, CURRENT_YEAR } from '../constants'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; {CURRENT_YEAR} {COMPANY_NAME}. Todos os direitos reservados.</p>
        <p className="footer-subtitle">Desenvolvido com React + Vite</p>
      </div>
    </footer>
  )
}

export default Footer

