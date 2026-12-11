import { useState } from 'react';
import { Mail, MapPin, Phone, Send, Shield } from 'lucide-react';
import { submitContactForm } from '../lib/api';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: '',
    contactMethod: 'email',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');
    try {
      await submitContactForm(formData);
      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        company: '',
        subject: '',
        message: '',
        contactMethod: 'email',
      });
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error) {
      setSubmitError(error.message || 'Unable to send your message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: <Mail size={20} />,
      title: 'Email',
      details: ['support@tronics.in', 'sales@tronics.in'],
      description: 'General inquiries & support',
    },
    {
      icon: <Phone size={20} />,
      title: 'Phone',
      details: ['+91 1800-123-4567', '+91 98765-43210'],
      description: 'Mon-Sat 10 AM‑7 PM IST',
    },
    {
      icon: <MapPin size={20} />,
      title: 'Office',
      details: ['Tech Park, Sector 62', 'Noida, Uttar Pradesh 201301'],
      description: 'By appointment only',
    },
  ];

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <h1 className="section-title">Contact Us</h1>
          <p>
            Get in touch with our engineering and support team. We're here to help with products, custom solutions, and
            technical questions.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Info */}
            <div>
              <div className="card-box">
                <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: 24 }}>Get in Touch</h2>
                <p style={{ color: '#475569', marginBottom: 32 }}>
                  Whether you need technical support, a custom quote, or just have a question about our products, our
                  team is ready to assist.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
                  {contactInfo.map((info, idx) => (
                    <div key={idx} style={{ display: 'flex', gap: 14 }}>
                      <div
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: 10,
                          background: 'rgba(16, 185, 129, 0.12)',
                          color: '#10b981',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        {info.icon}
                      </div>
                      <div>
                        <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 6 }}>{info.title}</h3>
                        {info.details.map((detail, i) => (
                          <div key={i} style={{ fontSize: '0.92rem', color: '#475569' }}>
                            {detail}
                          </div>
                        ))}
                        <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: 4 }}>
                          {info.description}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: 32, paddingTop: 24, borderTop: '1px solid var(--border-light)' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                    <Shield size={18} color="#10b981" />
                    <div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>Privacy & Security</div>
                      <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                        We never share your contact details. All inquiries are handled with strict confidentiality.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="card-box">
              <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: 24 }}>Send a Message</h2>

              {submitSuccess && (
                <div
                  style={{
                    background: 'rgba(16, 185, 129, 0.12)',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    color: '#065f46',
                    padding: '14px 18px',
                    borderRadius: 'var(--radius-md)',
                    marginBottom: 24,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <CheckCircle size={18} color="#10b981" />
                  <div>
                    <strong>Message sent successfully!</strong>
                    <div style={{ fontSize: '0.85rem' }}>We'll get back to you within 24 hours.</div>
                  </div>
                </div>
              )}
              {submitError && (
                <div role="alert" className="field-error" style={{ marginBottom: 16 }}>
                  {submitError}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="text-input"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                    {errors.name && <div className="field-error">{errors.name}</div>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="text-input"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                    />
                    {errors.email && <div className="field-error">{errors.email}</div>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="company">Company (Optional)</label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      className="text-input"
                      placeholder="Your company or organization"
                      value={formData.company}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="subject">Subject *</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      className="text-input"
                      placeholder="What is this regarding?"
                      value={formData.subject}
                      onChange={handleChange}
                    />
                    {errors.subject && <div className="field-error">{errors.subject}</div>}
                  </div>

                  <div className="form-field full">
                    <label htmlFor="message">Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      className="textarea-input"
                      rows={6}
                      placeholder="Tell us about your project, technical requirements, or questions..."
                      value={formData.message}
                      onChange={handleChange}
                    />
                    {errors.message && <div className="field-error">{errors.message}</div>}
                  </div>

                  <div className="form-field full">
                    <label style={{ marginBottom: 12 }}>Preferred Contact Method</label>
                    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                      {['email', 'phone', 'video'].map((method) => (
                        <label
                          key={method}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            cursor: 'pointer',
                            fontSize: '0.9rem',
                          }}
                        >
                          <input
                            type="radio"
                            name="contactMethod"
                            value={method}
                            checked={formData.contactMethod === method}
                            onChange={handleChange}
                            style={{ accentColor: '#10b981' }}
                          />
                          {method.charAt(0).toUpperCase() + method.slice(1)}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ marginTop: 28 }}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  {!isSubmitting && <Send size={16} />}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm" style={{ background: '#f8fafc' }}>
        <div className="container">
          <div className="section-header" style={{ textAlign: 'center' }}>
            <div>
              <div className="eyebrow">Response Time</div>
              <h2 className="section-title">We're Here to Help</h2>
              <p className="section-subtitle">
                Our engineering and support team typically responds within a few hours during business days.
              </p>
            </div>
          </div>
          <div className="stats-strip">
            <div className="stat-card">
              <strong>&lt; 4 hours</strong>
              <span>Technical support</span>
            </div>
            <div className="stat-card">
              <strong>&lt; 24 hours</strong>
              <span>Sales & quotes</span>
            </div>
            <div className="stat-card">
              <strong>&lt; 48 hours</strong>
              <span>Custom solution requests</span>
            </div>
            <div className="stat-card">
              <strong>7 days/week</strong>
              <span>Emergency engineering help</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// Helper component
function CheckCircle({ size, color }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}