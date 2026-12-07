import { useEffect, useState } from 'react';
import { Play, Pause, Headphones, ArrowUpRight } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';
import MediaModal from '../components/MediaModal';
import './Music.css';

const STATIC_TRACKS = [
  {
    id: 'W0FQZFdTQ8o',
    type: 'youtube',
    title: 'Aane Se Uske Aaye Bahar',
    genre: 'Romantic',
  },
  {
    id: 'yanrZrUAKhM',
    type: 'youtube',
    title: 'Aye Mere Humsafar',
    genre: 'Ghazal',
  },
  {
    id: '0JZ8QU5bTpQ',
    type: 'youtube',
    title: 'Gar Tum Bhula Na Doge',
    genre: 'Romantic',
  },
  {
    id: 'QGdWa9T572g',
    type: 'youtube',
    title: 'Diwane Hai Diwani Ko Na Ghar Chahiye',
    genre: 'Live',
  },
  {
    id: 'wB4rkrHANNU',
    type: 'youtube',
    title: 'Milne Ki Tum Koshish Karna',
    genre: 'Soulful',
  },
  {
    id: 'vccqBjhfHXY',
    type: 'youtube',
    title: 'Sato Janam Mai Tere Saath Rahunga',
    genre: 'Devotional',
  },
  {
    id: '929970a5-1918-46d7-91cc-aec1b1d63c57',
    type: 'suno',
    title: 'Romance, My feelings',
    genre: 'Original',
  },
];

const Music = ({ embedded = false }) => {
  const [activeTrack, setActiveTrack] = useState(null);
  const [modalTrack, setModalTrack] = useState(null);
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
            genre: 'Studio Upload',
          }));
        setUploadedTracks(audioItems);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const tracks = [...uploadedTracks, ...STATIC_TRACKS];

  const handlePlay = (track) => {
    setActiveTrack(track);
    setModalTrack(track);
  };

  const closeModal = () => {
    setModalTrack(null);
    setActiveTrack(null);
  };

  return (
    <div className={`music-page ${embedded ? 'page-shell--embedded' : 'page-shell'}`}>
      <div className="container">
        <SectionHeader
          index="02"
          eyebrow="Audio Catalogue"
          title="Songs &"
          accentWord="recordings"
          lead="Select any track below to listen in the studio deck or open the full player."
          as={embedded ? 'h2' : 'h1'}
          rightSlot={
            <a
              href="https://www.youtube.com/@zibriljohny"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              YouTube Channel <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          }
        />

        {/* Studio Deck */}
        <Reveal className="studio-deck editorial-panel">
          <div className="studio-deck__turntable" aria-hidden="true">
            <div className={`disc ${activeTrack ? 'is-spinning' : ''}`}>
              <div className="disc__grooves" />
              <div className="disc__label">ZJ</div>
            </div>
          </div>

          <div className="studio-deck__info">
            <div className="studio-deck__status">
              <span className={`status-dot ${activeTrack ? 'is-live' : ''}`} />
              <span>{activeTrack ? 'NOW PLAYING' : 'STUDIO DECK IDLE'}</span>
            </div>

            {activeTrack ? (
              <>
                <h3 className="studio-deck__title">{activeTrack.title}</h3>
                <p className="studio-deck__meta">Zibril Johny · {activeTrack.genre}</p>
                <div className="studio-deck__embed">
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
                      style={{ width: '100%', height: '120px', border: 'none', borderRadius: '4px' }}
                    />
                  ) : (
                    <iframe
                      src={`https://www.youtube.com/embed/${activeTrack.id}?autoplay=1&rel=0&controls=1`}
                      title={activeTrack.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      style={{ width: '100%', height: '84px', border: 'none', borderRadius: '4px' }}
                    />
                  )}
                </div>
              </>
            ) : (
              <>
                <h3 className="studio-deck__title">Select a recording</h3>
                <p className="studio-deck__meta">
                  {tracks.length} tracks spanning Hindi classics, ghazals, live sets, and originals.
                </p>
              </>
            )}
          </div>
        </Reveal>

        {/* Track Catalogue */}
        <Reveal delay={0.08} className="track-catalogue">
          <div className="track-catalogue__head">
            <span>NO.</span>
            <span>TITLE</span>
            <span className="track-catalogue__col-genre">CATEGORY</span>
            <span className="track-catalogue__col-action">PLAY</span>
          </div>

          <div className="track-catalogue__rows">
            {tracks.map((track, index) => {
              const isActive = activeTrack?.id === track.id;
              return (
                <button
                  type="button"
                  key={track.id}
                  className={`track-row ${isActive ? 'is-active' : ''}`}
                  onClick={() => handlePlay(track)}
                >
                  <span className="track-row__num">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span className="track-row__main">
                    <span className="track-row__thumb">
                      {track.type === 'suno' || track.type === 'audio' ? (
                        <span className="track-row__thumb-fallback">
                          <Headphones size={18} aria-hidden="true" />
                        </span>
                      ) : (
                        <img
                          src={`https://img.youtube.com/vi/${track.id}/default.jpg`}
                          alt=""
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      )}
                    </span>
                    <span className="track-row__text">
                      <span className="track-row__title">{track.title}</span>
                      <span className="track-row__artist">Zibril Johny</span>
                    </span>
                  </span>

                  <span className="track-row__genre">{track.genre}</span>

                  <span className="track-row__action" aria-hidden="true">
                    {isActive ? <Pause size={15} /> : <Play size={15} fill="currentColor" />}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>

      <MediaModal
        item={
          modalTrack
            ? {
                id: modalTrack.id,
                kind: modalTrack.type,
                title: modalTrack.title,
                subtitle: modalTrack.genre,
                url: modalTrack.url,
              }
            : null
        }
        onClose={closeModal}
      />
    </div>
  );
};

export default Music;
