import { useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';

const MediaModal = ({ item, onClose }) => {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="media-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.div
            className="media-modal-dialog"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="media-modal-header">
              <div className="media-modal-meta">
                <div className="media-modal-kicker">
                  Zibril Johny{item.subtitle ? ` · ${item.subtitle}` : ''}
                </div>
                <h3 className="media-modal-title">{item.title}</h3>
              </div>
              <button
                type="button"
                className="media-modal-close"
                onClick={onClose}
                aria-label="Close player"
              >
                <X size={18} />
              </button>
            </div>

            <div className="media-modal-body">
              {item.kind === 'audio' ? (
                <div className="media-modal-audio-box">
                  <audio
                    controls
                    autoPlay
                    src={item.url}
                    style={{ width: '100%' }}
                  />
                </div>
              ) : item.kind === 'suno' ? (
                <div className="media-modal-suno-box">
                  <iframe
                    src={`https://suno.com/embed/${item.id}`}
                    title={item.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    style={{ width: '100%', height: '140px', border: 'none', borderRadius: '4px' }}
                  />
                </div>
              ) : item.kind === 'video' ? (
                <div className="media-modal-aspect">
                  <video
                    src={item.url}
                    controls
                    autoPlay
                    className="media-modal-frame"
                  />
                </div>
              ) : (
                <div className="media-modal-aspect">
                  <iframe
                    src={`https://www.youtube.com/embed/${item.id}?autoplay=1&rel=0`}
                    title={item.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="media-modal-frame"
                  />
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MediaModal;
