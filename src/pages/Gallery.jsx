import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';
import './Gallery.css';

const PHOTOS = [
  {
    id: 1,
    category: 'Portrait',
    title: 'Official Artist Photo',
    span: 'tall',
    img: '/zibril-photo.png',
    description: 'Studio portrait session for Zibril Johny.',
  },
  {
    id: 2,
    category: 'Performance',
    title: 'Live Duet Performance',
    span: 'wide',
    img: '/gallery-1.jpg',
    description: 'Live duet performance on stage.',
  },
  {
    id: 3,
    category: 'Concert',
    title: 'Midnight Echoes Live',
    span: 'standard',
    img: '/gallery-2.jpg',
    description: 'Performing live at the Midnight Echoes concert.',
  },
  {
    id: 4,
    category: 'Event',
    title: 'College Fest — Udaan 2024',
    span: 'standard',
    img: '/gallery-3.jpg',
    description: 'Live stage appearance at the annual Udaan 2024 college festival.',
  },
  {
    id: 5,
    category: 'Event',
    title: 'Audience Moments',
    span: 'standard',
    img: '/gallery-4.jpg',
    description: 'Capturing moments with the audience after the live show.',
  },
  {
    id: 6,
    category: 'Concert',
    title: 'Campus Concert Night',
    span: 'wide',
    img: '/gallery-5.jpg',
    description: 'Evening concert performance.',
  },
];

const CATEGORIES = ['All', 'Portrait', 'Performance', 'Concert', 'Event'];

const Gallery = ({ embedded = false }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredPhotos =
    activeCategory === 'All'
      ? PHOTOS
      : PHOTOS.filter((photo) => photo.category === activeCategory);

  const selectedPhoto =
    selectedIndex !== null ? filteredPhotos[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, filteredPhotos.length]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setSelectedIndex(null);
  };

  return (
    <div className={`gallery-page ${embedded ? 'page-shell--embedded' : 'page-shell'}`}>
      <div className="container">
        <SectionHeader
          index="04"
          eyebrow="Contact Sheet"
          title="Stage &"
          accentWord="portraits"
          lead="Photographs from studio sessions, campus festivals, and live concerts."
          as={embedded ? 'h2' : 'h1'}
        />

        {/* Category Filter Tabs */}
        <div className="gallery-filters" role="tablist" aria-label="Filter photos by category">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`gallery-filter-btn ${activeCategory === category ? 'is-active' : ''}`}
              onClick={() => handleCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Editorial Photo Grid */}
        <div className="gallery-grid">
          {filteredPhotos.map((photo, index) => (
            <Reveal
              key={photo.id}
              delay={Math.min(index * 0.05, 0.25)}
              className={`gallery-cell ${activeCategory === 'All' ? `gallery-cell--${photo.span}` : ''}`}
            >
              <button
                type="button"
                className="gallery-card"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View ${photo.title}`}
              >
                <div className="gallery-card__frame">
                  <img
                    src={photo.img}
                    alt={photo.title}
                    loading="lazy"
                    className="gallery-card__img"
                  />
                  <span className="gallery-card__open" aria-hidden="true">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
                <div className="gallery-card__caption">
                  <span className="gallery-card__cat">
                    {String(index + 1).padStart(2, '0')} · {photo.category}
                  </span>
                  <h3 className="gallery-card__title">{photo.title}</h3>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            className="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.title}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              className="lightbox-dialog"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="lightbox-bar">
                <div className="lightbox-counter">
                  {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                  {String(filteredPhotos.length).padStart(2, '0')} · {selectedPhoto.category}
                </div>
                <div className="lightbox-controls">
                  {filteredPhotos.length > 1 && (
                    <>
                      <button
                        type="button"
                        className="lightbox-icon-btn"
                        onClick={() =>
                          setSelectedIndex(
                            (selectedIndex - 1 + filteredPhotos.length) % filteredPhotos.length
                          )
                        }
                        aria-label="Previous photo"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        className="lightbox-icon-btn"
                        onClick={() =>
                          setSelectedIndex((selectedIndex + 1) % filteredPhotos.length)
                        }
                        aria-label="Next photo"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    className="lightbox-icon-btn"
                    onClick={() => setSelectedIndex(null)}
                    aria-label="Close lightbox"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              <div className="lightbox-stage">
                <img
                  src={selectedPhoto.img}
                  alt={selectedPhoto.title}
                  className="lightbox-img"
                />
              </div>

              <div className="lightbox-footer">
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
