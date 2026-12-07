import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-brand__name">Zibril Johny</div>
            <p className="footer-brand__tagline">
              Vocalist &amp; performer dedicated to Hindi film classics, ghazals, and original recordings.
            </p>
          </div>

          <div className="footer-col">
            <h2 className="footer-col__heading">Directory</h2>
            <ul className="footer-list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/music">Music</Link></li>
              <li><Link to="/videos">Videos</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h2 className="footer-col__heading">Bookings &amp; Channels</h2>
            <ul className="footer-list">
              <li>
                <a href="mailto:jonnyhamar@gmail.com">jonnyhamar@gmail.com</a>
              </li>
              <li>
                <a href="mailto:zibriljohny@gmail.com">zibriljohny@gmail.com</a>
              </li>
              <li>
                <a href="tel:+919540100817">+91 95401 00817</a>
              </li>
              <li className="footer-social-row">
                <a
                  href="https://www.instagram.com/zibril_johny?igsh=bXhpbW13ZDcyc2lq"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-external"
                >
                  Instagram <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href="https://www.youtube.com/@zibriljohny"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-external"
                >
                  YouTube <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Zibril Johny. All rights reserved.</p>
          <Link to="/admin" className="footer-admin-link">Studio Upload</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
