import { motion, useReducedMotion } from 'framer-motion';
import Reveal from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';
import './About.css';

const REPERTOIRE = [
  {
    code: '01',
    title: 'Hindi Film Classics',
    detail: 'Timeless Bollywood melodies arranged with acoustic clarity and vocal restraint.',
  },
  {
    code: '02',
    title: 'Romantic Ghazals',
    detail: 'Intimate, lyric-led performances rooted in phrasing, breath control, and emotion.',
  },
  {
    code: '03',
    title: 'Live Stage & Duets',
    detail: 'College fests, concert nights, and collaborative duet sets built for live audiences.',
  },
  {
    code: '04',
    title: 'Original Recordings',
    detail: 'Independent compositions and studio releases sharing personal storytelling.',
  },
];

const MILESTONES = [
  {
    period: 'Live Stage',
    title: 'Udaan 2024 & Campus Concerts',
    description:
      'Headlined college festivals and live evening concerts including Udaan 2024 and Midnight Echoes live performances.',
  },
  {
    period: 'Sessions',
    title: 'Troly & Acoustic Video Series',
    description:
      'Recorded candid live-take vocal sessions across classic Hindi hits including Jimmy Jimmy Aaja Aaja, Leke Pahla Pahla Pyar, and Apni To Jaise Taise.',
  },
  {
    period: 'Original',
    title: 'Romance, My feelings',
    description:
      'Released an original vocal recording blending contemporary production with heartfelt Hindi melodic sensibility.',
  },
  {
    period: 'Archive',
    title: 'YouTube & Direct Media Studio',
    description:
      'Building a growing digital archive of live songs, official covers, and studio uploads at @zibriljohny.',
  },
];

const About = ({ embedded = false }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className={`about-page ${embedded ? 'page-shell--embedded' : 'page-shell'}`}>
      {!embedded && (
        <section className="about-intro container">
          <div className="about-intro__grid">
            <motion.div
              className="about-intro__copy"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="eyebrow">01 — Artist Profile</div>
              <h1 className="about-intro__title">
                The voice behind the{' '}
                <span className="editorial-italic">music.</span>
              </h1>
              <p className="about-intro__sub">
                Singer · Performer · Recording Artist
              </p>
            </motion.div>

            <motion.figure
              className="about-intro__media"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src="/zibril-photo.png"
                alt="Zibril Johny portrait"
                className="about-intro__img"
              />
            </motion.figure>
          </div>
        </section>
      )}

      <section className="container">
        <SectionHeader
          index="01"
          eyebrow="Biography"
          title="Rooted in"
          accentWord="melody"
          lead="Dedicated to Hindi film classics, ghazals, and heartfelt live performance."
          as="h2"
        />

        <div className="about-bio-grid">
          <Reveal className="about-bio-portrait">
            <div className="about-bio-portrait__frame">
              <img
                src="/zibril-photo.png"
                alt="Zibril Johny"
                className="about-bio-portrait__img"
              />
            </div>
            <div className="about-bio-portrait__meta">
              <span>ZIBRIL JOHNY</span>
              <span>HINDI &amp; BOLLYWOOD VOCALIST</span>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="about-bio-copy">
            <p className="about-bio-lead">
              Zibril Johny is a singer and live performer dedicated to the craft of Bollywood and Hindi music.
            </p>
            <div className="about-bio-paragraphs">
              <p>
                With a warm, expressive voice and unhurried delivery, Zibril brings beloved classics and original compositions to life. His YouTube channel documents that connection through live performances, cover songs, and studio recordings.
              </p>
              <p>
                From intimate romantic ghazals to high-energy Bollywood stage favourites, his repertoire spans decades of Hindi music while keeping the emotional core of every song front and center.
              </p>
            </div>

            <div className="repertoire-block">
              <div className="repertoire-block__heading">Core Repertoire</div>
              <div className="repertoire-list">
                {REPERTOIRE.map((item) => (
                  <div key={item.code} className="repertoire-row">
                    <span className="repertoire-row__code">{item.code}</span>
                    <div>
                      <h3 className="repertoire-row__title">{item.title}</h3>
                      <p className="repertoire-row__detail">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal className="milestones-block">
          <div className="milestones-block__header">
            <div className="eyebrow">Selected Highlights</div>
            <h2 className="milestones-block__title">Stage &amp; Studio Journey</h2>
          </div>

          <div className="milestones-list">
            {MILESTONES.map((item) => (
              <article key={item.title} className="milestone-row">
                <div className="milestone-row__period">{item.period}</div>
                <div className="milestone-row__body">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
};

export default About;
