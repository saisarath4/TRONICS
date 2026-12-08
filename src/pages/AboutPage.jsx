import { CheckCircle, HelpCircle, Shield, Truck, Users, Zap } from 'lucide-react';
import { SERVICES } from '../data/services';

const faqs = [
  {
    question: 'Do you offer technical support for your products?',
    answer:
      'Yes. Every product purchase includes access to our engineering support team via email, chat, or scheduled video call. We can help with integration, troubleshooting, and application guidance.',
  },
  {
    question: 'What is your return and warranty policy?',
    answer:
      'All products come with a 12‑month warranty covering defects. Returns are accepted within 30 days of delivery for a full refund, provided the item is unused and in original packaging.',
  },
  {
    question: 'Can you customize electronic components or systems?',
    answer:
      'Absolutely. Our engineering services include custom PCB design, firmware development, and system integration. Contact our solutions team for a custom quote.',
  },
  {
    question: 'How fast is shipping?',
    answer:
      'Orders placed before 2 PM ET ship same day. Free express shipping on orders $150+. Domestic deliveries typically arrive in 1‑3 business days.',
  },
  {
    question: 'Do you sell to businesses and educational institutions?',
    answer:
      'Yes. We offer volume pricing, custom invoicing, and dedicated account management for businesses, universities, and research labs.',
  },
];

export default function AboutPage() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <h1 className="section-title">About &amp; Services</h1>
          <p>
            Engineering‑first electronics, custom solutions, and expert support for professionals, creators, and
            educators.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="two-col-grid">
            <div>
              <div className="eyebrow">Our Mission</div>
              <h2 className="section-title">Precision Electronics, Built for Builders</h2>
              <p style={{ fontSize: '1.05rem', color: '#475569', marginTop: 16, lineHeight: 1.7 }}>
                TRONICS was founded by engineers who were tired of low‑quality components, vague specs, and poor
                support. We curate and design electronic products that meet professional standards—whether you're
                prototyping IoT devices, building audio systems, or powering industrial projects.
              </p>
              <ul className="feature-list" style={{ marginTop: 24 }}>
                <li>
                  <CheckCircle size={16} color="#10b981" />
                  <strong>Spec‑First Approach:</strong> Every product includes detailed technical documentation.
                </li>
                <li>
                  <CheckCircle size={16} color="#10b981" />
                  <strong>Engineering Support:</strong> Direct access to our technical team for integration help.
                </li>
                <li>
                  <CheckCircle size={16} color="#10b981" />
                  <strong>Quality Vetted:</strong> Components are tested for performance, efficiency, and durability.
                </li>
                <li>
                  <CheckCircle size={16} color="#10b981" />
                  <strong>Sustainable Packaging:</strong> Eco‑conscious materials and minimal plastic.
                </li>
              </ul>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800&q=80"
                alt="Engineering team working on electronics"
                style={{ borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-light)' }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: '#f8fafc' }}>
        <div className="container">
          <div className="section-header" style={{ textAlign: 'center' }}>
            <div>
              <div className="eyebrow">Our Services</div>
              <h2 className="section-title">Beyond Off‑the‑Shelf Products</h2>
              <p className="section-subtitle">
                From custom PCB design to system integration, we provide end‑to‑end electronic solutions.
              </p>
            </div>
          </div>
          <div className="category-grid" style={{ marginTop: 40 }}>
            {SERVICES.map((service) => (
              <div key={service.id} className="service-card">
                <div className="service-tag-row">
                  <div className="tag-pill">{service.category}</div>
                  <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                    Starting at ${service.startingPrice}
                  </div>
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{service.title}</h3>
                <p style={{ fontSize: '0.9rem', color: '#64748b', flex: 1 }}>{service.description}</p>
                <ul className="feature-list">
                  {service.features.map((feat, idx) => (
                    <li key={idx}>
                      <CheckCircle size={14} color="#10b981" />
                      {feat}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="btn btn-outline"
                  style={{ marginTop: 16 }}
                  onClick={() => window.location.href = '/contact'}
                >
                  Request Quote
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header" style={{ textAlign: 'center' }}>
            <div>
              <div className="eyebrow">Why Choose TRONICS</div>
              <h2 className="section-title">Built for Performance, Backed by Expertise</h2>
            </div>
          </div>
          <div className="stats-strip">
            <div className="stat-card">
              <Zap size={28} color="#10b981" />
              <strong>100+ Products</strong>
              <span>Curated & tested</span>
            </div>
            <div className="stat-card">
              <Shield size={28} color="#10b981" />
              <strong>12‑Month Warranty</strong>
              <span>On every product</span>
            </div>
            <div className="stat-card">
              <Users size={28} color="#10b981" />
              <strong>5‑Star Support</strong>
              <span>Engineering help included</span>
            </div>
            <div className="stat-card">
              <Truck size={28} color="#10b981" />
              <strong>2‑Day Shipping</strong>
              <span>Free on $150+</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: '#f8fafc' }}>
        <div className="container">
          <div className="section-header">
            <div>
              <div className="eyebrow">FAQ</div>
              <h2 className="section-title">Frequently Asked Questions</h2>
              <p className="section-subtitle">
                Common questions about our products, services, and policies.
              </p>
            </div>
          </div>
          <div className="faq-list">
            {faqs.map((faq, idx) => (
              <div key={idx} className="faq-item">
                <button
                  type="button"
                  className="faq-trigger"
                  onClick={(e) => {
                    const answer = e.currentTarget.nextElementSibling;
                    answer.style.display = answer.style.display === 'block' ? 'none' : 'block';
                  }}
                >
                  {faq.question}
                  <HelpCircle size={18} color="#64748b" />
                </button>
                <div className="faq-answer" style={{ display: 'none' }}>
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}