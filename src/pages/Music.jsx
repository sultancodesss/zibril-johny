import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Music2, X, Headphones } from 'lucide-react';

// Inline YouTube SVG (lucide-react doesn't export Youtube)
const YtIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8zM9.7 15.5V8.5l6.3 3.5-6.3 3.5z"/>
  </svg>
);
import './Music.css';

const STATIC_TRACKS = [
  {
    id: 'W0FQZFdTQ8o',
    type: 'youtube',
    title: 'Aane Se Uske Aaye Bahar',
    genre: 'Romantic',
    emoji: '🌸',
  },
  {
    id: 'yanrZrUAKhM',
    type: 'youtube',
    title: 'Aye Mere Humsafar',
    genre: 'Ghazal',
    emoji: '🎵',
  },
  {
    id: '0JZ8QU5bTpQ',
    type: 'youtube',
    title: 'Gar Tum Bhula Na Doge',
    genre: 'Romantic',
    emoji: '💫',
  },
  {
    id: 'QGdWa9T572g',
    type: 'youtube',
    title: 'Diwane Hai Diwani Ko Na Ghar Chahiye',
    genre: 'Live',
    emoji: '🎤',
  },
  {
    id: 'wB4rkrHANNU',
    type: 'youtube',
    title: 'Milne Ki Tum Koshish Karna',
    genre: 'Soulful',
    emoji: '❤️',
  },
  {
    id: 'vccqBjhfHXY',
    type: 'youtube',
    title: 'Sato Janam Mai Tere Saath Rahunga',
    genre: 'Devotional',
    emoji: '🙏',
  },
  {
    id: '929970a5-1918-46d7-91cc-aec1b1d63c57',
    type: 'suno',
    title: 'Romance, My feelings',
    genre: 'Original',
    emoji: '🎧',
  },
];

const Music = () => {
  const [activeTrack, setActiveTrack] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [uploadedTracks, setUploadedTracks] = useState([]);

  useEffect(() => {
    let active = true;
    fetch('/api/media')
      .then((r) => (r.ok ? r.json() : []))
      .then((items) => {
        if (!active || !Array.isArray(items)) return;
        const audioItems = items
          .filter((item) => item.type === 'audio')
          .map((item) => ({
            id: item.id,
            type: 'audio',
            title: item.title,
            url: item.url,
            genre: 'Uploaded Track',
            emoji: '🎶',
          }));
        setUploadedTracks(audioItems);
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  const tracks = [...uploadedTracks, ...STATIC_TRACKS];

  const handlePlay = (track) => {
    setActiveTrack(track);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setActiveTrack(null);
  };

  return (
    <div className="music-page pt-section">
      <div className="container">
        <motion.h1
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Songs &amp; <span className="text-gradient">Audio</span>
        </motion.h1>

        {/* Now Playing Hero */}
        {activeTrack ? (
          <motion.section
            className="featured-player glass-card"
            key={activeTrack.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="vinyl-container">
              <div className="vinyl-record spinning">
                <div className="vinyl-label">ZJ</div>
              </div>
              <div className="tonearm playing" />
            </div>
            <div className="player-interface">
              <div className="now-playing-info">
                <span className="badge">NOW PLAYING</span>
                <h2>{activeTrack.title}</h2>
                <p>Zibril Johny • {activeTrack.genre}</p>
              </div>
              <div className="audio-controls">
                <div className="yt-mini-embed">
                  {activeTrack.type === 'audio' ? (
                    <audio
                      controls
                      autoPlay
                      src={activeTrack.url}
                      style={{ width: '100%' }}
                    />
                  ) : activeTrack.type === 'suno' ? (
                    <iframe
                      src={`https://suno.com/embed/${activeTrack.id}`}
                      title={activeTrack.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      style={{ width: '100%', height: '120px', border: 'none', borderRadius: '10px' }}
                    />
                  ) : (
                    <iframe
                      src={`https://www.youtube.com/embed/${activeTrack.id}?autoplay=1&rel=0&controls=1`}
                      title={activeTrack.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      style={{ width: '100%', height: '80px', border: 'none', borderRadius: '10px' }}
                    />
                  )}
                </div>
              </div>
            </div>
          </motion.section>
        ) : (
          <motion.section
            className="featured-player glass-card hero-idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="vinyl-container">
              <div className="vinyl-record">
                <div className="vinyl-label">ZJ</div>
              </div>
              <div className="tonearm" />
            </div>
            <div className="player-interface">
              <div className="now-playing-info">
                <span className="badge">OFFICIAL SONGS</span>
                <h2>Zibril Johny</h2>
                <p>Select a track below to listen on YouTube</p>
              </div>
              <div className="idle-hint">
                <Headphones size={28} />
                <span>Choose a song to start listening</span>
              </div>
            </div>
          </motion.section>
        )}

        {/* Tracklist */}
        <div className="music-grid">
          <section className="tracklist-section" style={{ gridColumn: '1 / -1' }}>
            <h3 className="subsection-title">🎵 Tracks on YouTube</h3>
            <div className="tracklist glass-card">
              {tracks.map((track, index) => (
                <motion.div
                  key={track.id}
                  className={`track-item interactive ${activeTrack?.id === track.id ? 'track-active' : ''}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * index }}
                  onClick={() => handlePlay(track)}
                >
                  <span className="track-num">{index + 1}</span>
                  <div className="track-thumb-mini">
                    {track.type === 'suno' || track.type === 'audio' ? (
                      <div className="track-mini-img" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#333' }}>
                        <Headphones size={24} color="#b026ff" />
                      </div>
                    ) : (
                      <img
                        src={`https://img.youtube.com/vi/${track.id}/default.jpg`}
                        alt={track.title}
                        className="track-mini-img"
                        onError={e => { e.target.style.display = 'none'; }}
                      />
                    )}
                    {activeTrack?.id === track.id && (
                      <div className="track-playing-indicator">
                        <span /><span /><span />
                      </div>
                    )}
                  </div>
                  <div className="track-title-container">
                    <h4>{track.title}</h4>
                    <p>Zibril Johny • {track.genre}</p>
                  </div>
                  <span className="track-emoji">{track.emoji}</span>
                  <button className="track-play-btn">
                    {activeTrack?.id === track.id ? <Pause size={16} /> : <Play size={16} />}
                  </button>
                </motion.div>
              ))}
            </div>
          </section>
        </div>

        {/* YouTube Channel CTA */}
        <div className="yt-music-cta">
          <p>Listen to all songs on Zibril Johny's YouTube channel</p>
          <a
            href="https://youtube.com/@zibriljohny"
            target="_blank"
            rel="noopener noreferrer"
            className="yt-cta-btn"
          >
            <YtIcon size={20} />
            Open YouTube Channel
          </a>
        </div>
      </div>

      {/* Full Video Modal */}
      <AnimatePresence>
        {showModal && activeTrack && (
          <motion.div
            className="video-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div
              className="video-modal-content"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={e => e.stopPropagation()}
            >
              <button className="modal-close-btn" onClick={closeModal}>
                <X size={22} />
              </button>
              <div className="modal-video-title">
                <Music2 size={18} style={{ color: 'var(--color-primary, #b026ff)' }} />
                <h3>{activeTrack.title}</h3>
                <p>Zibril Johny</p>
              </div>
              <div
                className="iframe-wrapper"
                style={
                  activeTrack.type === 'suno'
                    ? { paddingBottom: '120px', overflow: 'visible' }
                    : activeTrack.type === 'audio'
                    ? { paddingBottom: '88px', overflow: 'visible', padding: '16px 24px 28px', height: 'auto' }
                    : {}
                }
              >
                {activeTrack.type === 'audio' ? (
                  <audio
                    controls
                    autoPlay
                    src={activeTrack.url}
                    style={{ width: '100%' }}
                  />
                ) : activeTrack.type === 'suno' ? (
                  <iframe
                    src={`https://suno.com/embed/${activeTrack.id}`}
                    title={activeTrack.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="yt-iframe"
                    style={{ height: '120px' }}
                  />
                ) : (
                  <iframe
                    src={`https://www.youtube.com/embed/${activeTrack.id}?autoplay=1&rel=0`}
                    title={activeTrack.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="yt-iframe"
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Music;
