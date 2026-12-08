import { useEffect, useState } from 'react';
import { Check, Heart, ShoppingCart, Star, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ProductModal() {
  const { selectedProduct, setSelectedProduct, addToCart, wishlist, toggleWishlist } = useStore();
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [selectedProduct]);

  useEffect(() => {
    if (!selectedProduct) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') setSelectedProduct(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [selectedProduct, setSelectedProduct]);

  if (!selectedProduct) return null;

  const isSaved = wishlist.includes(selectedProduct.id);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={() => setSelectedProduct(null)}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600 }}>
              SKU: {selectedProduct.sku} • {selectedProduct.brand}
            </span>
            <h2 id="modal-product-title" style={{ fontSize: '1.25rem', marginTop: 2 }}>
              {selectedProduct.name}
            </h2>
          </div>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            aria-label="Close product modal"
            onClick={() => setSelectedProduct(null)}
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="two-col-grid" style={{ gap: 24, alignItems: 'start' }}>
            <div>
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                style={{
                  width: '100%',
                  borderRadius: 14,
                  background: '#0b1120',
                }}
              />
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: 12,
                  fontSize: '0.86rem',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontWeight: 600 }}>
                  <Star size={15} fill="#f59e0b" color="#f59e0b" />
                  {selectedProduct.rating.toFixed(1)} ({selectedProduct.reviews} reviews)
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: '#059669', fontWeight: 600 }}>
                  <Check size={15} /> In Stock &amp; Bench-Tested
                </span>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 10 }}>
                <span className="font-display" style={{ fontSize: '1.7rem', fontWeight: 700 }}>
                  ${selectedProduct.price.toFixed(2)}
                </span>
                {selectedProduct.originalPrice && (
                  <span style={{ color: '#64748b', textDecoration: 'line-through' }}>
                    ${selectedProduct.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>

              <p style={{ color: '#475569', fontSize: '0.94rem', marginBottom: 16 }}>
                {selectedProduct.description}
              </p>

              <h4 style={{ fontSize: '0.92rem' }}>Technical Specifications</h4>
              <table className="spec-table">
                <tbody>
                  {selectedProduct.specs.map((spec) => (
                    <tr key={spec.label}>
                      <td>{spec.label}</td>
                      <td>{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 20, flexWrap: 'wrap' }}>
                <div className="qty-stepper" aria-label="Quantity selector">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                  >
                    -
                  </button>
                  <span>{qty}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQty((q) => q + 1)}
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ flex: 1 }}
                  onClick={() => {
                    addToCart(selectedProduct, qty);
                    setSelectedProduct(null);
                  }}
                >
                  <ShoppingCart size={17} />
                  Add to Cart — ${(selectedProduct.price * qty).toFixed(2)}
                </button>

                <button
                  type="button"
                  className="btn btn-outline"
                  aria-label="Toggle wishlist"
                  onClick={() => toggleWishlist(selectedProduct.id)}
                >
                  <Heart size={17} fill={isSaved ? '#ef4444' : 'none'} color={isSaved ? '#ef4444' : 'currentColor'} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
