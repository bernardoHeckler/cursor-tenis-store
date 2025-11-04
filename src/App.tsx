import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ShopProvider } from './contexts/ShopContext'
import Layout from './components/Layout'
import Home from './pages/Home'
import Sobre from './pages/Sobre'
import Contato from './pages/Contato'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Favorites from './pages/Favorites'

function App() {
  return (
    <ShopProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="sobre" element={<Sobre />} />
            <Route path="contato" element={<Contato />} />
            <Route path="produto/:id" element={<ProductDetails />} />
            <Route path="carrinho" element={<Cart />} />
            <Route path="favoritos" element={<Favorites />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ShopProvider>
  )
}

export default App
