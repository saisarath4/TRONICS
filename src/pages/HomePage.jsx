import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Shield, Truck, Zap } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../data/products';
import { SERVICES } from '../data/services';
import { useStore } from '../context/StoreContext';

export default function HomePage() {
  const { setSelectedProduct } = useStore();
  const featuredProducts = PRODUCTS.slice(0, 8);
  const trendingProducts = PRODUCTS.slice(8, 16);

  const categories = [
    {
      id: 1,
      label: 'Mobile & Accessories',
      icon: <Zap size={22} />,
      count: 42,
      href: '/products?category=mobile',
    },
    {
      id: 2,
      label: 'Home Appliances',
      icon: <Zap size={22} />,
      count: 28,
      href: '/products?category=kitchen',
    },
    {
      id: 3,
      label: 'Computing & Gaming',
      icon: <Zap size={22} />,
      count: 35,
      href: '/products?category=computing',
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-grid">
            <div>
              <div className="eyebrow eyebrow-dark">
                <span>Precision Electronics</span>
              </div>
              <h1 className="hero-title">
                Powering Tomorrow with <span>TRONICS</span>
              </h1>
              <p className="hero-desc">
                Premium electronic components, smart electrical systems, and high-fidelity audio gear for engineers,
                creators, and tech enthusiasts. Built with precision, backed by expertise.
              </p>
              <div className="hero-cta-row">
                <Link to="/products" className="btn btn-primary btn-lg">
                  Shop Electronics <ArrowRight size={16} />
                </Link>
                <Link to="/about" className="btn btn-outline-light btn-lg">
                  Explore Services
                </Link>
              </div>
              <div className="hero-trust-row">
                <div className="hero-trust-item">
                  <strong>Free Shipping</strong>
                  <span>On orders ₹5000+</span>
                </div>
                <div className="hero-trust-item">
                  <strong>1‑2 Year Warranty</strong>
                  <span>All products covered</span>
                </div>
                <div className="hero-trust-item">
                  <strong>Cash on Delivery</strong>
                  <span>Available across India</span>
                </div>
              </div>
            </div>
            <div className="hero-visual">
              <img
                src="https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800&q=80"
                alt="Advanced electronics and components"
              />
              <div className="hero-floating-badge">
                <CheckCircle size={16} color="#34d399" />
                <div>
                  <strong>Featured Product</strong>
                  <span>GaN Charger 100W</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section-sm">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="eyebrow">Shop by Category</div>
              <h2 className="section-title">Explore Precision Electronics</h2>
              <p className="section-subtitle">
                Curated categories for engineers, audio enthusiasts, and smart‑home builders.
              </p>
            </div>
            <Link to="/products" className="btn btn-outline">
              View All Categories <ArrowRight size={14} />
            </Link>
          </div>
          <div className="category-grid">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={cat.href}
                className="category-card"
                onClick={() => window.scrollTo(0, 0)}
              >
                <div>
                  <div className="category-icon-box">{cat.icon}</div>
                  <h3 style={{ marginTop: 12, fontSize: '1.1rem', fontWeight: 700 }}>{cat.label}</h3>
                  <p style={{ fontSize: '0.85rem', color: '#64748b', marginTop: 4 }}>
                    {cat.count} products
                  </p>
                </div>
                <ArrowRight size={16} color="#94a3b8" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="eyebrow">Editor's Pick</div>
              <h2 className="section-title">Featured Electronics</h2>
              <p className="section-subtitle">
                Handpicked by our engineering team for performance and reliability.
              </p>
            </div>
            <Link to="/products" className="btn btn-outline">
              View All Products <ArrowRight size={14} />
            </Link>
          </div>
          <div className="products-grid">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={() => setSelectedProduct(product)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="section-sm">
        <div className="container">
          <div className="promo-banner">
            <div>
              <div className="promo-code-chip">TRONICS10</div>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: 8 }}>
                Get 10% Off Your First Order
              </h2>
              <p style={{ fontSize: '1rem', color: '#cbd5e1', maxWidth: 500 }}>
                Use code <strong>TRONICS10</strong> at checkout for 10% discount on any order. Free shipping on
                orders over ₹5000. Cash on Delivery available.
              </p>
            </div>
            <Link to="/products" className="btn btn-primary btn-lg">
              Shop Now <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="eyebrow">Trending Now</div>
              <h2 className="section-title">Popular This Week</h2>
              <p className="section-subtitle">Top‑selling electronics and electrical gear.</p>
            </div>
          </div>
          <div className="products-grid products-grid-3">
            {trendingProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={() => setSelectedProduct(product)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="eyebrow">Our Services</div>
              <h2 className="section-title">Beyond the Products</h2>
              <p className="section-subtitle">
                Engineering support, custom solutions, and professional services.
              </p>
            </div>
            <Link to="/about" className="btn btn-outline">
              All Services <ArrowRight size={14} />
            </Link>
          </div>
          <div className="category-grid">
            {SERVICES.slice(0, 3).map((service) => (
              <div key={service.id} className="service-card">
                <div className="service-tag-row">
                  <div className="tag-pill">{service.category}</div>
                  <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Starting at ${service.startingPrice}</div>
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{service.title}</h3>
                <p style={{ fontSize: '0.9rem', color: '#64748b', flex: 1 }}>{service.description}</p>
                <ul className="feature-list">
                  {service.features.slice(0, 3).map((feat, idx) => (
                    <li key={idx}>
                      <CheckCircle size={14} color="#10b981" />
                      {feat}
                    </li>
                  ))}
                </ul>
                <Link to="/about" className="btn btn-outline" style={{ marginTop: 16 }}>
                  Learn More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="section-sm" style={{ background: '#f8fafc' }}>
        <div className="container">
          <div className="stats-strip">
            <div className="stat-card">
              <Truck size={24} color="#10b981" />
              <strong>Free Shipping</strong>
              <span>On orders ₹5000+</span>
            </div>
            <div className="stat-card">
              <Shield size={24} color="#10b981" />
              <strong>COD Available</strong>
              <span>Cash on Delivery</span>
            </div>
            <div className="stat-card">
              <Zap size={24} color="#10b981" />
              <strong>Easy Returns</strong>
              <span>10-Day Return Policy</span>
            </div>
            <div className="stat-card">
              <CheckCircle size={24} color="#10b981" />
              <strong>Genuine Products</strong>
              <span>Authorized Dealer</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}