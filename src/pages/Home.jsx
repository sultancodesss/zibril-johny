import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Play, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import heroImage from '../assets/hero.png';
import Reveal from '../components/Reveal';
import About from './About';
import Music from './Music';
import Videos from './Videos';
import Gallery from './Gallery';
import Contact from './Contact';
import './Home.css';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

const Home = () => {
  const prefersReducedMotion = useReducedMotion();

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <div className="home">
      {/* Editorial Hero */}
      <section className="hero">
        <div className="container hero-grid">
          <motion.div
            className="hero-copy"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
          >
            <div className="eyebrow">Official Portfolio · Vocalist &amp; Performer</div>

            <h1 className="hero-title">
              Where classic Hindi melody meets live{' '}
              <span className="editorial-italic">presence.</span>
            </h1>

            <p className="hero-lead">
              Zibril Johny brings Hindi film classics, romantic ghazals, and original studio recordings to life—on stage and on screen.
            </p>

            <div className="hero-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => scrollToSection('music')}
              >
                <Play size={16} fill="currentColor" aria-hidden="true" />
                Listen to Catalogue
              </button>
              <button
                type="button"
                className="btn-outline"
                onClick={() => scrollToSection('videos')}
              >
                Watch Sessions
                <ArrowDownRight size={16} aria-hidden="true" />
              </button>
              <Link to="/contact" className="hero-text-link">
                Booking Inquiries <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <dl className="hero-facts">
              <div className="hero-fact">
                <dt>Repertoire</dt>
                <dd>Hindi Classics &amp; Ghazals</dd>
              </div>
              <div className="hero-fact">
                <dt>Format</dt>
                <dd>Live Stage &amp; Studio</dd>
              </div>
              <div className="hero-fact">
                <dt>Channel</dt>
                <dd>
                  <a
                    href="https://www.youtube.com/@zibriljohny"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    @zibriljohny
                  </a>
                </dd>
              </div>
            </dl>
          </motion.div>

          <motion.figure
            className="hero-portrait"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.1, ease: EDITORIAL_EASE }}
          >
            <div className="hero-portrait__frame">
              <img
                src={heroImage}
                alt="Zibril Johny studio portrait"
                className="hero-portrait__img"
              />
            </div>
            <figcaption className="hero-portrait__caption">
              <span>FIG. 01 — STUDIO PORTRAIT</span>
              <span>ZIBRIL JOHNY</span>
            </figcaption>
          </motion.figure>
        </div>
      </section>

      {/* Featured Original Release */}
      <section className="release-strip">
        <div className="container">
          <Reveal className="release-strip__inner">
            <div className="release-strip__meta">
              <div className="eyebrow">Featured Recording</div>
              <h2 className="release-strip__title">
                Romance, <span className="editorial-italic">My feelings</span>
              </h2>
              <p className="release-strip__desc">
                An original vocal composition exploring melody and emotional restraint, available to stream directly below or inside the full music archive.
              </p>
            </div>
            <div className="release-strip__player">
              <iframe
                src="https://suno.com/embed/929970a5-1918-46d7-91cc-aec1b1d63c57"
                title="Zibril Johny — Romance, My feelings"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
                className="release-strip__iframe"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Portfolio Sections */}
      <div className="home-sections">
        <section id="about" className="home-band">
          <About embedded />
        </section>
        <section id="music" className="home-band">
          <Music embedded />
        </section>
        <section id="videos" className="home-band">
          <Videos embedded />
        </section>
        <section id="gallery" className="home-band">
          <Gallery embedded />
        </section>
        <section id="contact" className="home-band">
          <Contact embedded />
        </section>
      </div>
    </div>
  );
};

export default Home;
