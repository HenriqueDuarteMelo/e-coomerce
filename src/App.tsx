import { HashRouter, Route, Routes } from 'react-router-dom'
import { Header } from './components/Header/Header'
import { Footer } from './components/Footer/Footer'
import { ToastContainer } from './components/Toast/ToastContainer'
import { ScrollToTop } from './components/ScrollToTop/ScrollToTop'
import { Home } from './pages/Home/Home'
import { Cart } from './pages/Cart/Cart'
import { ProductDetails } from './pages/ProductDetails/ProductDetails'
import { Checkout } from './pages/Checkout/Checkout'
import { OrderConfirmation } from './pages/OrderConfirmation/OrderConfirmation'
import { Favorites } from './pages/Favorites/Favorites'

function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col">
        <Header />

        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/carrinho" element={<Cart />} />
            <Route
              path="/produtos/:id"
              element={<ProductDetails />}
            />
            <Route path="/checkout" element={<Checkout />} />
            <Route
              path="/pedido-confirmado"
              element={<OrderConfirmation />}
            />
            <Route
              path="/favoritos"
              element={<Favorites />}
            />
            <Route
              path="*"
              element={<Home />}
            />
          </Routes>
        </div>

        <Footer />
      </div>

      <ToastContainer />
    </HashRouter>
  )
}

export default App
