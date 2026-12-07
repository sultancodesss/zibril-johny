import { motion } from 'framer-motion';
import { Award, Music, Star, Users, Calendar } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* Fullscreen Intro */}
      <section className="about-hero">
        <div className="about-hero-bg" />
        <div className="container about-hero-content">
          <div className="about-hero-inner">
            <motion.div
              className="about-hero-photo-wrap"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="about-photo-glow" />
              <img
                src="/zibril-photo.png"
                alt="Zibril Johny"
                className="about-hero-photo"
              />
            </motion.div>
            <motion.div
              className="about-hero-text"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <span className="badge" style={{ marginBottom: '16px' }}>ARTIST</span>
              <h1 className="about-title">
                The Man Behind The <span className="text-gradient">Music</span>
              </h1>
              <p className="about-hero-sub">Singer · Performer · Creator</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats & Genres */}
      <section className="section container">
        <div className="stats-grid">
          <div className="glass-card stat-card">
            <Users size={40} className="stat-icon" />
            <h3>10M+</h3>
            <p>Monthly Listeners</p>
          </div>
          <div className="glass-card stat-card">
            <Star size={40} className="stat-icon" />
            <h3>1.5B+</h3>
            <p>Total Streams</p>
          </div>
          <div className="glass-card stat-card">
            <Award size={40} className="stat-icon" />
            <h3>15</h3>
            <p>Major Awards</p>
          </div>
          <div className="glass-card stat-card">
            <Music size={40} className="stat-icon" />
            <h3>Synthwave / R&B</h3>
            <p>Signature Sound</p>
          </div>
        </div>
      </section>

      {/* Biography */}
      <section className="section container">
        <div className="bio-container glass-card">
          <div className="bio-with-photo">
            <div className="bio-photo-col">
              <div className="bio-photo-frame">
                <img src="/zibril-photo.png" alt="Zibril Johny" className="bio-photo" />
                <div className="bio-photo-border" />
              </div>
            </div>
            <div className="bio-text-col">
              <h2 className="section-title" style={{marginBottom: '30px', textAlign: 'left'}}>Biography</h2>
              <div className="bio-content">
                <p className="lead-text">
                  Zibril Johny is a passionate singer and performer dedicated to the art of Bollywood and Hindi music.
                </p>
                <p>
                  With a soulful voice and heartfelt delivery, Zibril brings classics and original compositions to life. His YouTube channel showcases his love for music with live performances, cover songs, and original recordings.
                </p>
                <p>
                  From romantic ghazals to energetic Bollywood hits, Zibril's repertoire spans a wide range, captivating listeners with his authentic and emotive style.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Career Timeline */}
      <section className="section container timeline-section">
        <h2 className="section-title">Career <span className="text-gradient">Timeline</span></h2>
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-marker"><Calendar size={20} /></div>
            <div className="timeline-content glass-card">
              <h3>2018</h3>
              <h4>The Breakthrough</h4>
              <p>Released debut EP "Neon Shadows" which gained viral success on major streaming platforms.</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-marker"><Calendar size={20} /></div>
            <div className="timeline-content glass-card">
              <h3>2020</h3>
              <h4>First World Tour</h4>
              <p>Sold out the "Midnight Echoes" tour across 20 countries, establishing a reputation for cinematic live shows.</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-marker"><Calendar size={20} /></div>
            <div className="timeline-content glass-card">
              <h3>2023</h3>
              <h4>Grammy Nomination</h4>
              <p>Album "Emotional Override" nominated for Best Progressive R&B Album.</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-marker"><Calendar size={20} /></div>
            <div className="timeline-content glass-card">
              <h3>Present</h3>
              <h4>Global Icon</h4>
              <p>Currently producing the highly anticipated 4th studio album and preparing for a stadium tour.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
