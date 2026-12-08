import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import CartDrawer from './components/CartDrawer';
import ProductModal from './components/ProductModal';
import CheckoutModal from './components/CheckoutModal';
import { useStore } from './context/StoreContext';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

function App() {
  const { toast, isCartOpen, isCheckoutOpen, selectedProduct, setIsCartOpen } = useStore();

  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />

      {toast && <Toast message={toast.message} />}
      {isCartOpen && <CartDrawer onClose={() => setIsCartOpen(false)} />}
      {selectedProduct && <ProductModal />}
      {isCheckoutOpen && <CheckoutModal />}
    </div>
  );
}

export default App;