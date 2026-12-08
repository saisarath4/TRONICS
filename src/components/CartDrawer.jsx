import { useState } from 'react';
import { ArrowRight, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function CartDrawer() {
  const {
    cart,
    cartSummary,
    promoCode,
    isCartOpen,
    setIsCartOpen,
    setIsCheckoutOpen,
    updateCartQuantity,
    removeFromCart,
    applyPromoCode,
  } = useStore();

  const [codeInput, setCodeInput] = useState('');

  if (!isCartOpen) return null;

  const handlePromoSubmit = (e) => {
    e.preventDefault();
    if (!codeInput.trim()) return;
    if (applyPromoCode(codeInput)) {
      setCodeInput('');
    }
  };

  return (
    <div
      className="overlay-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
      onClick={() => setIsCartOpen(false)}
    >
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <ShoppingBag size={20} color="#059669" />
            <h3 style={{ fontSize: '1.1rem' }}>Your Cart ({cartSummary.itemCount})</h3>
          </div>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            aria-label="Close cart"
            onClick={() => setIsCartOpen(false)}
          >
            <X size={17} />
          </button>
        </div>

        <div className="drawer-body">
          {/* Free Shipping Progress */}
          <div
            style={{
              background: '#f1f5f9',
              padding: '12px 14px',
              borderRadius: 10,
              marginBottom: 16,
            }}
          >
            <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: 6 }}>
              {cartSummary.amountToFreeShipping > 0
                ? `Add $${cartSummary.amountToFreeShipping.toFixed(2)} more for free express shipping`
                : 'You unlocked FREE express shipping!'}
            </div>
            <div
              style={{
                height: 6,
                background: '#cbd5e1',
                borderRadius: 999,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${cartSummary.freeShippingProgress}%`,
                  height: '100%',
                  background: '#10b981',
                  transition: 'width 0.25s ease',
                }}
              />
            </div>
          </div>

          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 12px', color: '#64748b' }}>
              <ShoppingBag size={40} style={{ margin: '0 auto 12px', opacity: 0.45 }} />
              <p style={{ fontWeight: 600, color: '#0f172a', marginBottom: 6 }}>
                Your hardware cart is empty
              </p>
              <p style={{ fontSize: '0.88rem' }}>
                Explore GaN power gear, audio DACs, smart home sensors, and bench tools.
              </p>
            </div>
          ) : (
            <div>
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} />
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: 8,
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{item.name}</div>
                        <div style={{ fontSize: '0.76rem', color: '#64748b' }}>
                          {item.categoryLabel}
                        </div>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => removeFromCart(item.id)}
                        style={{
                          border: 'none',
                          background: 'transparent',
                          color: '#64748b',
                          cursor: 'pointer',
                          padding: 2,
                        }}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginTop: 10,
                      }}
                    >
                      <div className="qty-stepper">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${item.name}`}
                          onClick={() => updateCartQuantity(item.id, -1)}
                        >
                          -
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.name}`}
                          onClick={() => updateCartQuantity(item.id, 1)}
                        >
                          +
                        </button>
                      </div>
                      <strong style={{ fontSize: '0.95rem' }}>
                        ${(item.price * item.quantity).toFixed(2)}
                      </strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="drawer-footer">
            <form onSubmit={handlePromoSubmit} style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
              <input
                type="text"
                className="text-input"
                placeholder="Promo code (try TRONICS10)"
                aria-label="Promo code"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
              />
              <button type="submit" className="btn btn-outline btn-sm">
                Apply
              </button>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.88rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#475569' }}>
                <span>Subtotal</span>
                <span>${cartSummary.subtotal.toFixed(2)}</span>
              </div>
              {promoCode && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#059669' }}>
                  <span>Discount ({promoCode})</span>
                  <span>-${cartSummary.discount.toFixed(2)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#475569' }}>
                <span>Shipping</span>
                <span>{cartSummary.shipping === 0 ? 'FREE' : `$${cartSummary.shipping.toFixed(2)}`}</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '1.05rem',
                  fontWeight: 700,
                  paddingTop: 8,
                  borderTop: '1px solid #e2e8f0',
                }}
              >
                <span>Total</span>
                <span>${cartSummary.total.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%', marginTop: 14 }}
              onClick={() => {
                setIsCartOpen(false);
                setIsCheckoutOpen(true);
              }}
            >
              Proceed to Checkout
              <ArrowRight size={17} />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
