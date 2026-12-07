import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer section">
      <div className="container footer-container">
        <div className="footer-brand">
          <h2>ZIBRIL<span className="text-gradient">JOHNY</span></h2>
          <p className="tagline">"Where Emotions Become Music"</p>
        </div>
        
        <div className="footer-socials">
          {/* Instagram SVG */}
          <a href="https://www.instagram.com/zibril_johny?igsh=bXhpbW13ZDcyc2lq" target="_blank" rel="noopener noreferrer" className="social-icon interactive" aria-label="Instagram">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
          
          {/* Youtube SVG */}
          <a href="https://www.youtube.com/@zibriljohny" target="_blank" rel="noopener noreferrer" className="social-icon interactive" aria-label="Youtube">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.41 19c1.71.46 8.59.46 8.59.46s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96 29 29 0 0 0 .46-5.29 29 29 0 0 0-.46-5.33z"></path>
              <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
            </svg>
          </a>
          
          
          
          
      
        </div>
        
        <div className="footer-links">
          <Link to="/about" className="interactive">About</Link>
          <Link to="/music" className="interactive">Music</Link>
          <Link to="/contact" className="interactive">Contact Management</Link>
        </div>
        
        <div className="footer-copy">
          <p>&copy; {new Date().getFullYear()} Zibril Johny. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
