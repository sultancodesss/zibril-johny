import Reveal from './Reveal';

const SectionHeader = ({
  index,
  eyebrow,
  title,
  accentWord,
  lead,
  as = 'h2',
  rightSlot = null,
}) => {
  const HeadingTag = as;

  return (
    <Reveal className="section-header">
      <div className="eyebrow">
        {index ? `${index} — ` : ''}
        {eyebrow}
      </div>
      <div className="section-header__row">
        <HeadingTag className="section-header__title">
          {title}
          {accentWord ? (
            <>
              {' '}
              <span className="editorial-italic">{accentWord}</span>
            </>
          ) : null}
        </HeadingTag>
        {lead ? <p className="section-header__lead">{lead}</p> : null}
        {rightSlot}
      </div>
    </Reveal>
  );
};

export default SectionHeader;
