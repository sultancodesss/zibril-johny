import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X } from 'lucide-react';

// Inline YouTube SVG (lucide-react doesn't export Youtube)
const YtIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8zM9.7 15.5V8.5l6.3 3.5-6.3 3.5z"/>
  </svg>
);
import './Videos.css';

const STATIC_VIDEOS = [
  {
    id: 'yanrZrUAKhM',
    title: 'Aye Mere Humsafar',
    category: 'Live Song',
  },
  {
    id: '0JZ8QU5bTpQ',
    title: 'Gar Tum Bhula Na Doge',
    category: 'Official Song',
  },
  {
    id: 'QGdWa9T572g',
    title: 'Diwane Hai Diwani Ko Na Ghar Chahiye',
    category: 'Live Song',
  },
  {
    id: 'wB4rkrHANNU',
    title: 'Milne Ki Tum Koshish Karna',
    category: 'Live Song',
  },
  {
    id: 'K5qR1yUa7m8',
    title: 'Jimmy Jimmy Aaja Aaja',
    category: 'Troly Song',
  },
  {
    id: 'vccqBjhfHXY',
    title: 'Sato Janam Mai Tere Saath Rahunga',
    category: 'Troly Song',
  },
  {
    id: 'bCAHzrZRmMU',
    title: 'Leke Pahla Pahla Pyar',
    category: 'Troly Song',
  },
  {
    id: '46cI2r5VA7g',
    title: 'Apni To Jaise Taise',
    category: 'Troly Song',
  },
];

const Videos = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [uploadedVideos, setUploadedVideos] = useState([]);

  useEffect(() => {
    let active = true;
    fetch('/api/media')
      .then((r) => (r.ok ? r.json() : []))
      .then((items) => {
        if (!active || !Array.isArray(items)) return;
        const vids = items
          .filter((item) => item.type === 'video')
          .map((item) => ({
            id: item.id,
            title: item.title,
            category: 'Uploaded Video',
            url: item.url,
            type: 'video',
          }));
        setUploadedVideos(vids);
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  const featuredVideo = {
    id: 'W0FQZFdTQ8o',
    title: 'Aane Se Uske Aaye Bahar',
    label: 'LATEST RELEASE',
  };

  const videos = [...uploadedVideos, ...STATIC_VIDEOS];

  return (
    <div className="videos-page pt-section">
      <div className="container">
        <motion.h1
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Cinematic <span className="text-gradient">Visuals</span>
        </motion.h1>

        {/* Featured Video */}
        <section className="featured-video-section">
          <motion.div
            className="featured-video-container interactive"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            onClick={() => setSelectedVideo(featuredVideo)}
          >
            <div className="featured-thumb-wrapper">
              <img
                src={`https://img.youtube.com/vi/${featuredVideo.id}/hqdefault.jpg`}
                alt={featuredVideo.title}
                className="featured-thumb-img"
              />
              <div className="featured-thumb-overlay" />
              <div className="play-button-overlay">
                <Play size={40} className="play-icon" fill="currentColor" />
              </div>
              <div className="featured-video-info glass-card">
                <span className="badge">{featuredVideo.label}</span>
                <h2>{featuredVideo.title}</h2>
                <p>Zibril Johny</p>
              </div>
              <div className="yt-badge-corner">
                <YtIcon size={20} />
                YouTube
              </div>
            </div>
          </motion.div>
        </section>

        {/* Video Grid */}
        <section className="video-grid-section">
          <h2 className="subsection-title">Music Videos</h2>
          <div className="video-grid">
            {videos.map((video, index) => (
              <motion.div
                key={video.id}
                className="video-card interactive"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ y: -10 }}
                onClick={() => setSelectedVideo(video)}
              >
                <div className="video-thumbnail-wrapper">
                  {video.type === 'video' ? (
                    <video
                      src={video.url}
                      className="video-thumb-img"
                      muted
                      preload="metadata"
                    />
                  ) : (
                    <img
                      src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                      alt={video.title}
                      className="video-thumb-img"
                      onError={e => { e.target.style.display = 'none'; }}
                    />
                  )}
                  <div className="thumb-overlay" />
                  <div className="play-button-overlay small-play">
                    <Play size={24} className="play-icon" fill="currentColor" />
                  </div>
                  <span className="video-category-badge">{video.category}</span>
                </div>
                <div className="video-info">
                  <h3>{video.title}</h3>
                  <p>Zibril Johny</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* View More on YouTube */}
        <div className="yt-channel-cta">
          <a
            href="https://youtube.com/@zibriljohny"
            target="_blank"
            rel="noopener noreferrer"
            className="yt-cta-btn neon-glow"
          >
            <YtIcon size={22} />
            View All on YouTube
          </a>
        </div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            className="video-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedVideo(null)}
          >
            <motion.div
              className="video-modal-content"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={e => e.stopPropagation()}
            >
              <button
                className="modal-close-btn"
                onClick={() => setSelectedVideo(null)}
              >
                <X size={24} />
              </button>
              <div className="modal-video-title">
                <h3>{selectedVideo.title}</h3>
                <p>Zibril Johny</p>
              </div>
              <div className="iframe-wrapper">
                {selectedVideo.type === 'video' ? (
                  <video
                    src={selectedVideo.url}
                    controls
                    autoPlay
                    className="yt-iframe"
                  />
                ) : (
                  <iframe
                    src={`https://www.youtube.com/embed/${selectedVideo.id}?autoplay=1&rel=0`}
                    title={selectedVideo.title}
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

export default Videos;
