import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useCMSData } from '../context/useCMSData';

const links = [
  ['heroBlock', 'home', 'Home'],
  ['aboutBlock', 'about', 'About'],
  ['servicesBlock', 'services', 'Services'],
  ['projectsBlock', 'work', 'Work'],
  ['processBlock', 'process', 'Process'],
  ['faqBlock', 'faq', 'FAQ'],
] as const;

export function Brand() {
  const { siteConfig } = useCMSData();
  return (
    <a className="brand" href="#home" aria-label={siteConfig.specialistName + ' SEO home'}>
      <svg width="38" height="34" viewBox="0 0 38 34" fill="currentColor" aria-hidden="true">
        <path d="M1 31 7 16h7L8 31zm10 0 9-23h7l-9 23zm10 0L32 3h6L28 31z" />
      </svg>
      <span>{siteConfig.specialistName}<b>SEO</b></span>
    </a>
  );
}

export function Navbar() {
  const { sections, siteConfig } = useCMSData();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const targets = [...document.querySelectorAll<HTMLElement>('main section[id]')];
    const track = () => {
      const current = targets.filter(el => el.getBoundingClientRect().top <= innerHeight * 0.25 + 75).pop();
      setActive(current?.id || 'home');
    };
    const dismiss = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    track();
    window.addEventListener('scroll', track, { passive: true });
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      window.removeEventListener('scroll', track);
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, [sections]);

  return (
    <header className="site-header" ref={header}
      onKeyDown={event => {
        if (open && event.key === 'Escape') {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onClick={event => {
        if ((event.target as Element).closest('a')) setOpen(false);
      }}>
      <div className="wrap menu-row">
        <Brand />
        <button className="menu-toggle" ref={toggle} aria-expanded={open}
          aria-controls="navigation" aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" className={open ? 'expanded' : ''} aria-label="Main">
          {links.map(([type, id, label]) => sections.some(section => section._type === type) && (
            <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}>{label}</a>
          ))}
        </nav>
        <a href="#contact" className="btn header-action">{siteConfig.ctaLabel || 'Let’s talk'} <ArrowUpRight size={18} /></a>
      </div>
    </header>
  );
}
