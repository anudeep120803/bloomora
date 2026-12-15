
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

import ScrollToTop from './components/common/ScrollToTop';

import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import PlaceholderPage from './pages/PlaceholderPage';
import ProductPreviewPage from './pages/ProductPreviewPage';

import './App.css';

function App() {
  return (
    <BrowserRouter>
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
            element={
              <PlaceholderPage title="Plant Finder" />
            }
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
            element={
              <PlaceholderPage title="My Wishlist" />
            }
          />

          <Route
            path="/account"
            element={
              <PlaceholderPage title="My Account" />
            }
          />

          <Route
            path="/cart"
            element={
              <PlaceholderPage title="Shopping Cart" />
            }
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
    </BrowserRouter>
  );
}

export default App;
