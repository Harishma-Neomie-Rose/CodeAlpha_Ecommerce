import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useState } from "react"; // Add this import
import ProductList from "./pages/ProductList";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderHistory from "./pages/OrderHistory";
import Auth from "./pages/Auth";
import ProtectedRoute from "./pages/ProtectedRoute";
import "./App.css";

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // Add this state
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <Router>
      <nav className="navbar">
        <Link to="/" className="logo" onClick={closeMobileMenu}>JollyBuy</Link>
        
        {/* Hamburger Menu Button */}
        <button 
          className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Desktop Navigation */}
        <div className="nav-links">
          {isLoggedIn && <Link to="/cart" onClick={closeMobileMenu}>Cart</Link>}
          {isLoggedIn && <Link to="/orders" onClick={closeMobileMenu}>Order History</Link>}
          {isLoggedIn ? (
            <button
              onClick={() => {
                localStorage.removeItem("isLoggedIn");
                window.location.reload();
              }}
            >
              Logout
            </button>
          ) : null}
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'active' : ''}`}>
        <div className="nav-links">
          {isLoggedIn && <Link to="/cart" onClick={closeMobileMenu}>Cart</Link>}
          {isLoggedIn && <Link to="/orders" onClick={closeMobileMenu}>Order History</Link>}
          {isLoggedIn ? (
            <button
              onClick={() => {
                localStorage.removeItem("isLoggedIn");
                closeMobileMenu();
                window.location.reload();
              }}
            >
              Logout
            </button>
          ) : null}
        </div>
      </div>

      <Routes>
        {/* Your existing routes remain the same */}
        <Route path="/auth" element={<Auth />} />
        <Route path="/" element={<ProtectedRoute><ProductList /></ProtectedRoute>} />
        <Route path="/product/:id" element={<ProtectedRoute><ProductDetails /></ProtectedRoute>} />
        <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
        <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
        <Route path="/orders" element={<ProtectedRoute><OrderHistory /></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}

export default App;