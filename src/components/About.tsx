import { ArrowDownRight } from 'lucide-react';
import { useCMSData } from '../context/useCMSData';

export function About() {
  const { aboutData, siteConfig } = useCMSData();
  const portrait = siteConfig.profileImage;
  return (
    <section id="about" className="section wrap split">
      <div>
        <div className="label">About me</div>
        <h2>{aboutData.headline}</h2>
        {portrait?.url && <img className="portrait" src={portrait.url} alt={portrait.alt || siteConfig.specialistName} width="320" height="400" loading="lazy" />}
      </div>
      <div className="bio">
        {aboutData.introParagraphs.map(text => <p key={text}>{text}</p>)}
        <a className="inline-link" href="#contact">Discuss a project <ArrowDownRight size={18} /></a>
      </div>
    </section>
  );
}
