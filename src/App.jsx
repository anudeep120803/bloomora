import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

import ScrollToTop from './components/common/ScrollToTop';

import CartProvider from './context/CartProvider';
import WishlistProvider from './context/WishlistProvider';

import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import PlaceholderPage from './pages/PlaceholderPage';
import ProductPreviewPage from './pages/ProductPreviewPage';
import CartPage from './pages/CartPage';
import WishlistPage from './pages/WishlistPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderConfirmationPage from './pages/OrderConfirmationPage';
import OrderHistoryPage from './pages/OrderHistoryPage';
import PlantFinderPage from './pages/PlantFinderPage';
import BouquetBuilderPage from './pages/BouquetBuilderPage';
import PaymentSandboxPage from './pages/PaymentSandboxPage';

import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <WishlistProvider>
          <ScrollToTop />

          <div className="app-shell">
            <Navbar />

            <Routes>
              <Route
                path="/"
                element={<HomePage />}
              />

              <Route
                path="/shop"
                element={<ShopPage />}
              />

              <Route
                path="/shop/flowers"
                element={
                  <ShopPage initialCategory="fresh-flowers" />
                }
              />

              <Route
                path="/shop/plants"
                element={
                  <ShopPage initialCategory="plants" />
                }
              />

              <Route
                path="/products/:slug"
                element={<ProductPreviewPage />}
              />

              <Route
                path="/plant-finder"
                element={<PlantFinderPage />}
              />

              <Route
                path="/bouquet-builder"
                element={<BouquetBuilderPage />}
              />

              <Route
                path="/payment-sandbox"
                element={<PaymentSandboxPage />}
              />

              <Route
                path="/search"
                element={
                  <Navigate
                    to="/shop"
                    replace
                    state={{ focusSearch: true }}
                  />
                }
              />

              <Route
                path="/wishlist"
                element={<WishlistPage />}
              />

              <Route
                path="/account"
                element={<OrderHistoryPage />}
              />

              <Route
                path="/cart"
                element={<CartPage />}
              />

              <Route
                path="/checkout"
                element={<CheckoutPage />}
              />

              <Route
                path="/orders"
                element={
                  <Navigate
                    to="/account"
                    replace
                  />
                }
              />

              <Route
                path="/orders/:orderId"
                element={<OrderConfirmationPage />}
              />

              <Route
                path="*"
                element={
                  <PlaceholderPage title="Page Not Found" />
                }
              />
            </Routes>

            <Footer />
          </div>
        </WishlistProvider>
      </CartProvider>
    </BrowserRouter>
  );
}