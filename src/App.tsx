import { lazy, Suspense, useState } from 'react';
import { CMSProvider } from './context/CMSContext';
import { useCMSData } from './context/useCMSData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustStrip } from './components/TrustStrip';
import { About } from './components/About';
import { Services } from './components/Services';
import { Projects } from './components/Projects';
import { Process } from './components/Process';
import { Insights } from './components/Insights';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { useDesktopMotion } from './hooks/useDesktopMotion';
import { VisualSectionWrapper } from './components/VisualSectionWrapper';
import { VisualEditorBadge } from './components/VisualEditorBadge';
import {
  HeadingTextBlockComponent, RichTextBlockComponent, ImageBlockComponent,
  ImageWithTextBlockComponent, CtaBlockComponent,
} from './components/blocks';
import type { PageSectionBlock } from './types';
import './App.css';

const VisualEditing = lazy(() => import('@sanity/visual-editing/react').then(module => ({ default: module.VisualEditing })));

function Portfolio() {
  const [service, setService] = useState('');
  const { sections, isVisualEditing, moveSection, addSection, removeSection } = useCMSData();
  useDesktopMotion(sections, isVisualEditing);
  const contact = () => document.getElementById('contact')?.scrollIntoView();

  function renderSection(block: PageSectionBlock) {
    switch (block._type) {
      case 'heroBlock': return <Hero block={block} />;
      case 'trustStripBlock': return <TrustStrip />;
      case 'aboutBlock': return <About />;
      case 'servicesBlock': return <Services onSelectService={setService} />;
      case 'projectsBlock': return <Projects />;
      case 'processBlock': return <Process />;
      case 'insightsBlock': return <Insights />;
      case 'faqBlock': return <FAQ />;
      case 'contactBlock': return <Contact service={service} onService={setService} />;
      case 'headingTextBlock': return <HeadingTextBlockComponent block={block} />;
      case 'richTextBlock': return <RichTextBlockComponent block={block} />;
      case 'imageBlock': return <ImageBlockComponent block={block} />;
      case 'imageWithTextBlock': return <ImageWithTextBlockComponent block={block} onOpenContact={contact} />;
      case 'ctaBlock': return <CtaBlockComponent block={block} onOpenContact={contact} />;
      case 'trustBlock':
      case 'whyChooseBlock':
        return <section className="wrap section"><h2>{block.headline || 'Work directly with me.'}</h2>
          <p className="subheading">You’ll have one point of contact for the audit, implementation and reporting.</p></section>;
      case 'kottakkalSeoBlock':
        return <section className="wrap section"><h2>{block.headline || 'Local SEO for Kottakkal.'}</h2>
          <p className="subheading">{block.subheadline || 'I help customers find the right branch, check opening hours and get in touch through Search and Maps.'}</p>
          <a className="inline-link" href="#contact">Discuss local SEO</a></section>;
      // Legacy testimonial blocks only contain sample reviews.
      case 'testimonialsBlock': return null;
    }
  }

  return (
    <>
      <a className="skip" href="#main-content">Skip to content</a>
      <Navbar />
      <CustomCursor />
      <main id="main-content">
        {sections.map((section, index) => (
          <VisualSectionWrapper key={section._key} section={section} index={index}
            totalSections={sections.length} isVisualEditing={isVisualEditing}
            onMoveUp={idx => moveSection(idx, idx - 1)}
            onMoveDown={idx => moveSection(idx, idx + 1)}
            onRemove={removeSection} onInsertAfter={addSection}>
            {renderSection(section)}
          </VisualSectionWrapper>
        ))}
      </main>
      <Footer />
      {isVisualEditing && (
        <Suspense fallback={null}>
          <VisualEditing portal />
          <VisualEditorBadge sectionsCount={sections.length} />
        </Suspense>
      )}
    </>
  );
}

export function App() {
  return <CMSProvider><Portfolio /></CMSProvider>;
}

export default App;
