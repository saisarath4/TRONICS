import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ShieldCheck, Zap } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Footer() {
  const { showToast } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Please enter a valid email address');
      return;
    }
    setSubscribed(true);
    setEmail('');
    showToast('Subscribed to TRONICS engineering dispatches!');
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-logo" style={{ marginBottom: 14 }}>
              <span className="brand-mark">
                <Zap size={19} strokeWidth={2.5} />
              </span>
              <span>TRONICS</span>
            </Link>
            <p style={{ fontSize: '0.9rem', color: '#94a3b8', maxWidth: 300 }}>
              Your trusted online store for genuine electronics, home appliances, and mobile accessories in India.
              Best prices, cash on delivery, and easy returns.
            </p>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                marginTop: 16,
                fontSize: '0.82rem',
                color: '#34d399',
              }}
            >
              <ShieldCheck size={16} />
              <span>UL / CE / IEC 62368-1 Certified Hardware</span>
            </div>
          </div>

          <div>
            <h4 className="footer-title">Navigation</h4>
            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/products">All Products</Link>
              </li>
              <li>
                <Link to="/about">About &amp; Services</Link>
              </li>
              <li>
                <Link to="/contact">Contact &amp; Support</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Categories</h4>
            <ul className="footer-links">
              <li>
                <Link to="/products?category=power">UPS & Inverters</Link>
              </li>
              <li>
                <Link to="/products?category=audio">Audio & Headphones</Link>
              </li>
              <li>
                <Link to="/products?category=smart-home">Smart Home</Link>
              </li>
              <li>
                <Link to="/products?category=computing">Laptops & Computing</Link>
              </li>
              <li>
                <Link to="/products?category=kitchen">Kitchen Appliances</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Engineering Dispatch</h4>
            <p style={{ fontSize: '0.86rem', color: '#94a3b8', marginBottom: 12 }}>
              Get firmware updates, lab guides, and early access to new GaN &amp; IoT releases.
            </p>
            <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: 8 }}>
              <input
                type="email"
                className="text-input"
                placeholder="you@domain.com"
                aria-label="Newsletter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  background: '#0f172a',
                  borderColor: '#334155',
                  color: '#f8fafc',
                }}
              />
              <button type="submit" className="btn btn-primary btn-sm">
                <Mail size={15} />
                Join
              </button>
            </form>
            {subscribed && (
              <p style={{ fontSize: '0.8rem', color: '#34d399', marginTop: 8 }}>
                You are subscribed. Welcome to TRONICS!
              </p>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} TRONICS Electronics India Pvt. Ltd.</span>
          <span>GSTIN: 09AABCT3512Q1Z2 • PAN: ABCTY1234D</span>
        </div>
      </div>
    </footer>
  );
}
