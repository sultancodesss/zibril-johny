import { useEffect, useState } from 'react';
import { Play, ArrowUpRight } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';
import MediaModal from '../components/MediaModal';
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

const FEATURED_VIDEO = {
  id: 'W0FQZFdTQ8o',
  title: 'Aane Se Uske Aaye Bahar',
  category: 'Latest Release',
};

const Videos = ({ embedded = false }) => {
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
    return () => {
      active = false;
    };
  }, []);

  const videos = [...uploadedVideos, ...STATIC_VIDEOS];

  return (
    <div className={`videos-page ${embedded ? 'page-shell--embedded' : 'page-shell'}`}>
      <div className="container">
        <SectionHeader
          index="03"
          eyebrow="Video Sessions"
          title="Visual"
          accentWord="performances"
          lead="Live recordings, studio sessions, and official releases."
          as={embedded ? 'h2' : 'h1'}
          rightSlot={
            <a
              href="https://youtube.com/@zibriljohny"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              Watch on YouTube <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          }
        />

        {/* Featured Screening */}
        <Reveal className="featured-screening">
          <button
            type="button"
            className="featured-screening__card"
            onClick={() => setSelectedVideo(FEATURED_VIDEO)}
            aria-label={`Play featured video: ${FEATURED_VIDEO.title}`}
          >
            <div className="featured-screening__media">
              <img
                src={`https://img.youtube.com/vi/${FEATURED_VIDEO.id}/hqdefault.jpg`}
                alt={FEATURED_VIDEO.title}
                className="featured-screening__img"
              />
              <div className="featured-screening__scrim" />
              <span className="featured-screening__play" aria-hidden="true">
                <Play size={24} fill="currentColor" />
              </span>
            </div>

            <div className="featured-screening__meta">
              <div>
                <div className="featured-screening__tag">{FEATURED_VIDEO.category}</div>
                <h3 className="featured-screening__title">{FEATURED_VIDEO.title}</h3>
              </div>
              <span className="featured-screening__cta">
                Watch Session <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </div>
          </button>
        </Reveal>

        {/* Video Archive Grid */}
        <div className="video-archive-head">
          <span className="eyebrow">Archive ({videos.length})</span>
        </div>

        <div className="video-grid">
          {videos.map((video, index) => (
            <Reveal key={video.id} delay={Math.min(index * 0.04, 0.24)}>
              <button
                type="button"
                className="video-card"
                onClick={() => setSelectedVideo(video)}
              >
                <div className="video-card__frame">
                  {video.type === 'video' ? (
                    <video
                      src={video.url}
                      className="video-card__img"
                      muted
                      preload="metadata"
                    />
                  ) : (
                    <img
                      src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                      alt={video.title}
                      loading="lazy"
                      className="video-card__img"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  )}
                  <div className="video-card__scrim" />
                  <span className="video-card__play" aria-hidden="true">
                    <Play size={16} fill="currentColor" />
                  </span>
                </div>

                <div className="video-card__body">
                  <div className="video-card__meta">
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <span>{video.category}</span>
                  </div>
                  <h3 className="video-card__title">{video.title}</h3>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <MediaModal
        item={
          selectedVideo
            ? {
                id: selectedVideo.id,
                kind: selectedVideo.type === 'video' ? 'video' : 'youtube',
                title: selectedVideo.title,
                subtitle: selectedVideo.category,
                url: selectedVideo.url,
              }
            : null
        }
        onClose={() => setSelectedVideo(null)}
      />
    </div>
  );
};

export default Videos;
