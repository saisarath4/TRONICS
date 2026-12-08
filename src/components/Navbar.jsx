import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingCart, X, Zap } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';

export default function Navbar() {
  const { cartSummary, wishlist, setIsCartOpen, setSelectedProduct } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const liveMatches = trimmedQuery
    ? PRODUCTS.filter(
        (item) =>
          item.name.toLowerCase().includes(trimmedQuery) ||
          item.categoryLabel.toLowerCase().includes(trimmedQuery) ||
          item.brand.toLowerCase().includes(trimmedQuery)
      ).slice(0, 4)
    : [];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setIsSearchFocused(false);
    setMobileOpen(false);
    navigate(trimmedQuery ? `/products?q=${encodeURIComponent(searchQuery.trim())}` : '/products');
  };

  return (
    <>
      <div className="announcement-bar">
        Free shipping on orders over <strong>₹5000</strong> • Use code{' '}
        <strong>TRONICS10</strong> for 10% off at checkout
      </div>

      <header className="site-header">
        <div className="container navbar-inner">
          <Link to="/" className="brand-logo" onClick={() => setMobileOpen(false)}>
            <span className="brand-mark">
              <Zap size={19} strokeWidth={2.5} />
            </span>
            <span>TRONICS</span>
          </Link>

          <nav className="nav-links" aria-label="Primary Navigation">
            <NavLink
              to="/"
              end
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              Home
            </NavLink>
            <NavLink
              to="/products"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              Products
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              About &amp; Services
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              Contact
            </NavLink>
          </nav>

          <div className="nav-search-wrap">
            <form className="nav-search-form" onSubmit={handleSearchSubmit}>
              <Search size={16} color="#94a3b8" />
              <input
                type="search"
                className="nav-search-input"
                placeholder="Search mobiles, laptops, electronics..."
                aria-label="Search products"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setTimeout(() => setIsSearchFocused(false), 180)}
              />
            </form>

            {isSearchFocused && liveMatches.length > 0 && (
              <div className="search-dropdown" role="listbox">
                {liveMatches.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="search-dropdown-item"
                    onMouseDown={() => {
                      setSelectedProduct(item);
                      setIsSearchFocused(false);
                    }}
                  >
                    <img src={item.image} alt={item.name} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{item.name}</div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                        {item.categoryLabel} • ${item.price.toFixed(2)}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-btn"
              aria-label="View saved wishlist items"
              onClick={() => navigate('/products?saved=1')}
              title="Saved Wishlist"
            >
              <Heart size={18} />
              {wishlist.length > 0 && <span className="badge-count">{wishlist.length}</span>}
            </button>

            <button
              type="button"
              className="icon-btn"
              aria-label="Open shopping cart"
              onClick={() => setIsCartOpen(true)}
              title="Shopping Cart"
            >
              <ShoppingCart size={18} />
              {cartSummary.itemCount > 0 && (
                <span className="badge-count">{cartSummary.itemCount}</span>
              )}
            </button>

            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
          <form className="nav-search-form" onSubmit={handleSearchSubmit}>
            <Search size={16} color="#94a3b8" />
            <input
              type="search"
              className="nav-search-input"
              placeholder="Search electronics & electrical gear..."
              aria-label="Search products mobile"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>

          <nav className="mobile-nav-list" aria-label="Mobile Navigation">
            <NavLink
              to="/"
              end
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              Home
            </NavLink>
            <NavLink
              to="/products"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              Products
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              About &amp; Services
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              Contact
            </NavLink>
          </nav>
        </div>
      </header>
    </>
  );
}
