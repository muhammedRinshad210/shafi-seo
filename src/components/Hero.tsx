import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { useCMSData } from '../context/useCMSData';
import type { HeroBlock } from '../types';

const imageBase = import.meta.env.BASE_URL + 'images/search-growth-burgundy';

export function Hero({ block }: { block: HeroBlock }) {
  const { siteConfig, sections } = useCMSData();
  const { specialistName, availability, heroHeadline, heroSubheadline, location } = siteConfig;
  const hasWork = sections.some(section => section._type === 'projectsBlock');

  return (
    <section id="home" className="hero">
      <div className="wrap hero-layout">
        <div className="intro">
          <div className={'availability ' + availability.status}>
            <span aria-hidden="true" />{availability.badgeText}
          </div>
          <h1>Hi, I’m {specialistName}.<strong>{block.headline || heroHeadline}</strong></h1>
          <p>{block.subheadline || heroSubheadline}</p>
          <div className="actions">
            <a className="btn solid" href="#contact">
              {block.ctaPrimaryLabel || 'Work with me'} <ArrowUpRight size={20} />
            </a>
            <a className="btn" href={hasWork ? '#work' : '#services'}>
              {block.ctaSecondaryLabel || (hasWork ? 'View my work' : 'View services')} <ArrowDown size={18} />
            </a>
          </div>
          <div className="location"><MapPin size={16} />Based in {location}</div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-art-frame">
            <img
              src={imageBase + '.webp'}
              srcSet={`${imageBase}-small.webp 640w, ${imageBase}.webp 1120w`}
              sizes="(max-width: 800px) min(89vw, 410px), min(42vw, 570px)"
              width="1120"
              height="1120"
              alt=""
              fetchPriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
