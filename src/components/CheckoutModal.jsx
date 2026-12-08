import { useState } from 'react';
import { CheckCircle2, Lock, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function CheckoutModal() {
  const { isCheckoutOpen, setIsCheckoutOpen, cart, cartSummary, clearCart, showToast } = useStore();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
    paymentMethod: 'card',
  });
  const [errors, setErrors] = useState({});
  const [orderId, setOrderId] = useState(null);

  if (!isCheckoutOpen) return null;

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required';
    if (!form.email.includes('@')) next.email = 'Valid email is required';
    if (!form.address.trim()) next.address = 'Shipping address is required';
    if (!form.city.trim()) next.city = 'City is required';
    if (!form.postalCode.trim()) next.postalCode = 'Postal code is required';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const generatedId = `TRN-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generatedId);
    clearCart();
    showToast(`Order ${generatedId} confirmed!`);
  };

  const handleClose = () => {
    setOrderId(null);
    setErrors({});
    setIsCheckoutOpen(false);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Checkout"
      onClick={handleClose}
    >
      <div className="modal-card" style={{ maxWidth: 620 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Lock size={18} color="#059669" />
            <h2 style={{ fontSize: '1.2rem' }}>
              {orderId ? 'Order Confirmed' : 'Express Hardware Checkout'}
            </h2>
          </div>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            aria-label="Close checkout"
            onClick={handleClose}
          >
            <X size={17} />
          </button>
        </div>

        <div className="modal-body">
          {orderId ? (
            <div style={{ textAlign: 'center', padding: '18px 8px' }}>
              <CheckCircle2 size={52} color="#10b981" style={{ margin: '0 auto 14px' }} />
              <h3 style={{ fontSize: '1.5rem', marginBottom: 8 }}>Thank you, {form.fullName}!</h3>
              <p style={{ color: '#475569', marginBottom: 16 }}>
                Your TRONICS order <strong>{orderId}</strong> has been queued for QA bench
                verification and dispatch. A confirmation receipt was sent to{' '}
                <strong>{form.email}</strong>.
              </p>
              <button type="button" className="btn btn-dark" onClick={handleClose}>
                Continue Shopping
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div
                style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: 10,
                  padding: '12px 16px',
                  marginBottom: 18,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span style={{ fontSize: '0.9rem', color: '#475569' }}>
                  {cart.reduce((s, i) => s + i.quantity, 0)} item(s) • Express Insured Dispatch
                </span>
                <strong className="font-display" style={{ fontSize: '1.15rem' }}>
                  ${cartSummary.total.toFixed(2)}
                </strong>
              </div>

              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="chk-name">Full Name</label>
                  <input
                    id="chk-name"
                    className="text-input"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Alex Mercer"
                  />
                  {errors.fullName && <span className="field-error">{errors.fullName}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="chk-email">Email Address</label>
                  <input
                    id="chk-email"
                    type="email"
                    className="text-input"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="alex@company.com"
                  />
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>

                <div className="form-field full">
                  <label htmlFor="chk-address">Street Address</label>
                  <input
                    id="chk-address"
                    className="text-input"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder="742 Circuitry Way, Suite 4B"
                  />
                  {errors.address && <span className="field-error">{errors.address}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="chk-city">City</label>
                  <input
                    id="chk-city"
                    className="text-input"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="Austin"
                  />
                  {errors.city && <span className="field-error">{errors.city}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="chk-zip">Postal Code</label>
                  <input
                    id="chk-zip"
                    className="text-input"
                    value={form.postalCode}
                    onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                    placeholder="78701"
                  />
                  {errors.postalCode && <span className="field-error">{errors.postalCode}</span>}
                </div>

                <div className="form-field full">
                  <label htmlFor="chk-pay">Payment Method</label>
                  <select
                    id="chk-pay"
                    className="select-input"
                    value={form.paymentMethod}
                    onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
                  >
                    <option value="card">Credit / Debit Card (Demo Checkout)</option>
                    <option value="po">Enterprise Purchase Order (Net-30)</option>
                    <option value="upi">Instant Bank / Wire Transfer</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg"
                style={{ width: '100%', marginTop: 20 }}
              >
                Place Order — ${cartSummary.total.toFixed(2)}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
