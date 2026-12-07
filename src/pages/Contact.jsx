import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';
import './Contact.css';

const Contact = ({ embedded = false }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className={`contact-page ${embedded ? 'page-shell--embedded' : 'page-shell'}`}>
      <div className="container">
        <SectionHeader
          index="05"
          eyebrow="Bookings & Inquiries"
          title="Get in"
          accentWord="touch"
          lead="For live bookings, press inquiries, and musical collaborations, contact management directly or write a message."
          as={embedded ? 'h2' : 'h1'}
        />

        <div className="contact-layout">
          {/* Direct Channels */}
          <Reveal className="contact-directory">
            <div className="contact-directory__intro">
              <h3 className="contact-block-title">Direct Channels</h3>
              <p className="contact-block-desc">
                Available for concerts, campus festivals, private events, and studio collaborations.
              </p>
            </div>

            <dl className="contact-rows">
              <div className="contact-row">
                <dt>General Booking</dt>
                <dd>
                  <a href="mailto:jonnyhamar@gmail.com">
                    jonnyhamar@gmail.com <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </dd>
              </div>
              <div className="contact-row">
                <dt>Press &amp; PR</dt>
                <dd>
                  <a href="tel:+919540100817">
                    +91 95401 00817 <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </dd>
              </div>
              <div className="contact-row">
                <dt>Management</dt>
                <dd>
                  <a href="mailto:zibriljohny@gmail.com">
                    zibriljohny@gmail.com <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>

          {/* Inquiry Form */}
          <Reveal delay={0.08} className="contact-form-panel editorial-panel">
            <h3 className="contact-block-title">Send a Message</h3>

            {submitted ? (
              <div className="contact-confirmation" role="status">
                <div className="contact-confirmation__badge">
                  <Check size={18} aria-hidden="true" />
                </div>
                <h4>Message received</h4>
                <p>
                  Thank you for reaching out. Zibril&apos;s team will review your inquiry and follow up shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="field">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Your name or organization"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div className="field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    placeholder="Event dates, venue, or collaboration details..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn-primary contact-submit">
                  Send Inquiry <ArrowUpRight size={16} aria-hidden="true" />
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </div>
  );
};

export default Contact;
