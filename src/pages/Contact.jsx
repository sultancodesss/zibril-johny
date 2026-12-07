import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Globe, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="contact-page pt-section">
      <div className="container">
        <motion.h1 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Get In <span className="text-gradient">Touch</span>
        </motion.h1>

        <div className="contact-grid">
          {/* Info Card */}
          <section className="contact-info-section">
            <div className="glass-card contact-info-card">
              <h2 className="subsection-title">Management & Bookings</h2>
              <p className="contact-desc">
                For booking inquiries, press relations, and collaborations, please contact our team directly or fill out the inquiry form.
              </p>

              <div className="contact-details">
                <div className="detail-item">
                  <Mail className="detail-icon" />
                  <div>
                    <h4>General Booking</h4>
                    <p>jonnyhamar@gmail.com</p>
                  </div>
                </div>
                <div className="detail-item">
                  <Phone className="detail-icon" />
                  <div>
                    <h4>Press & PR</h4>
                    <p>+91 (9540100817)</p>
                  </div>
                </div>
                <div className="detail-item">
                  <Globe className="detail-icon" />
                  <div>
                    <h4>Global Management</h4>
                    <p>zibriljohny@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Form Card */}
          <section className="contact-form-section">
            <div className="glass-card contact-form-card">
              <h2 className="subsection-title">Send Message</h2>
              {submitted ? (
                <div className="submit-success">
                  <h3>Thank You!</h3>
                  <p>Your message has been successfully transmitted. Zibril's team will contact you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group">
                    <label htmlFor="name">Your Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      required 
                      className="interactive"
                      value={formData.name} 
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Your Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      required 
                      className="interactive"
                      value={formData.email} 
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })} 
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Your Message</label>
                    <textarea 
                      id="message" 
                      rows="5" 
                      required 
                      className="interactive"
                      value={formData.message} 
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })} 
                    ></textarea>
                  </div>
                  <button type="submit" className="btn-primary submit-btn interactive">
                    <Send size={16} className="inline-icon" /> Send Message
                  </button>
                </form>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Contact;
