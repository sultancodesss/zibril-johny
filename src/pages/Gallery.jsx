import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import './Gallery.css';

const Gallery = () => {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const photos = [
    { id: 1, category: 'Portrait', title: 'Official Artist Photo', size: 'tall', img: '/zibril-photo.png', description: 'Studio photoshoot session for Zibril Johny.' },
    { id: 2, category: 'Performance', title: 'Live Duet Performance', size: 'short', img: '/gallery-1.jpg', description: 'Energetic live duet performance on stage.' },
    { id: 3, category: 'Concert', title: 'Midnight Echoes Live', size: 'tall', img: '/gallery-2.jpg', description: 'Entertaining the massive crowd at the Midnight Echoes concert.' },
    { id: 4, category: 'Event', title: 'College Fest - Udaan 2024', size: 'short', img: '/gallery-3.jpg', description: 'Special appearance and performance at the annual college fest.' },
    { id: 5, category: 'Selfie', title: 'Girls Event Show', size: 'tall', img: '/gallery-4.jpg', description: 'Capturing moments with fans at the Girls Event Show.' },
    { id: 6, category: 'Concert', title: 'Collage Event', size: 'short', img: '/gallery-5.jpg', description: 'Collage Event Show.'},
  ];

  return (
    <div className="gallery-page pt-section">
      <div className="container">
        <motion.h1
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Photo <span className="text-gradient">Gallery</span>
        </motion.h1>

        <div className="gallery-masonry">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.id}
              className={`gallery-item ${photo.size} interactive`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelectedPhoto(photo)}
            >
              <div className="gallery-img-placeholder">
                <img
                  src={photo.img}
                  alt={photo.title}
                  className="gallery-real-img"
                />
                <div className="gallery-img-glow" />
                <div className="zoom-icon-overlay">
                  <ZoomIn size={28} />
                </div>
                <div className="gallery-img-text">
                  <span className="photo-category">{photo.category}</span>
                  <h3>{photo.title}</h3>
                </div>

                
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            className="gallery-lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              className="gallery-lightbox-content"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              onClick={e => e.stopPropagation()}
            >
              <button className="lightbox-close-btn" onClick={() => setSelectedPhoto(null)}>
                <X size={24} />
              </button>
              <img src={selectedPhoto.img} alt={selectedPhoto.title} className="lightbox-img" />
              <div className="lightbox-caption">
                <h3>{selectedPhoto.title}</h3>
                <p>{selectedPhoto.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
