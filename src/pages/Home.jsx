import { motion } from "framer-motion";
import { Play, Video } from "lucide-react";
import heroImage from "../assets/hero.png";
import About from "./About";
import Music from "./Music";
import Videos from "./Videos";
import Tours from "./Tours";
import Gallery from "./Gallery";
import Store from "./Store";
import Contact from "./Contact";
import "./Home.css";

const Home = () => {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-particles"></div>
        <div className="container hero-container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h1 className="hero-title">
              Feel Every <span className="text-gradient">Beat</span>
            </h1>
            <p className="hero-subtitle">Official Website of Zibril Johny</p>

            <div className="hero-buttons">
              <button
                type="button"
                className="btn-primary interactive"
                onClick={() => scrollToSection("music")}
              >
                <Play size={20} className="inline-icon" /> Listen Now
              </button>
              <button
                type="button"
                className="btn-outline interactive"
                onClick={() => scrollToSection("videos")}
              >
                <Video size={20} className="inline-icon" /> Watch Videos
              </button>
            </div>
          </motion.div>

          <motion.div
            className="hero-image-wrapper"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
          >
            <div className="hero-glow"></div>
            <div className="artist-portrait-placeholder">
              <img src={heroImage} alt="Zibril Johny" className="hero-image" />
            </div>
          </motion.div>
        </div>

        <div className="scroll-indicator">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="mouse-icon"
          />
        </div>
      </section>

      {/* Latest Release */}
      <section className="section spotify-section">
        <div className="container">
          <h2 className="section-title">
            Latest <span className="text-gradient">Release</span>
          </h2>
          <div className="latest-release-container glass-card" style={{ padding: '30px', maxWidth: '800px', margin: '0 auto', borderRadius: '20px' }}>
            <iframe
              src="https://suno.com/embed/929970a5-1918-46d7-91cc-aec1b1d63c57"
              title="Zibril Johny Original Song"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ width: '100%', height: '150px', border: 'none', borderRadius: '12px' }}
            />
          </div>
        </div>
      </section>

      {/* All Portfolio Sections */}
      <div className="home-sections">
        <section id="about" className="home-embedded-section">
          <About />
        </section>
        <section id="music" className="home-embedded-section">
          <Music />
        </section>
        <section id="videos" className="home-embedded-section">
          <Videos />
        </section>
        <section id="tours" className="home-embedded-section">
          <Tours />
        </section>
        <section id="gallery" className="home-embedded-section">
          <Gallery />
        </section>
        <section id="store" className="home-embedded-section">
          <Store />
        </section>
        <section id="contact" className="home-embedded-section">
          <Contact />
        </section>
      </div>
    </div>
  );
};

export default Home;
