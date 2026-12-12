import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Search } from 'lucide-react';
import { examples } from '../data/examples';
import { useCMSData } from '../context/useCMSData';

export function Projects() {
  const { projects } = useCMSData();
  const published = projects.filter(project => project.published);
  const [selected, setSelected] = useState(0);
  const example = examples[selected];
  return (
    <section id="work" className="section wrap">
      <div className="label">My work</div>
      {published.length > 0 && (
        <div className="case-list">
          <h2>Client projects.</h2>
          {published.map(project => (
            <details className="question" key={project.id}>
              <summary>{project.title} <ArrowDown size={20} /></summary>
              {project.image && <img src={project.image} loading="lazy" alt="" />}
              <p>{project.summary}</p>
              <p>{project.challenge}</p>
              {project.strategy.map(step => <p key={step}>{step}</p>)}
              {project.results.map(result => <p key={result.label}><strong>{result.label} · {result.value}</strong> {result.context}</p>)}
              {project.projectUrl && <a className="inline-link" href={project.projectUrl}>Visit project <ArrowUpRight /></a>}
            </details>
          ))}
        </div>
      )}
      <h2>SEO in practice.</h2>
      <p className="subheading">Choose a sample brief to see what I’d change and how I’d measure it.</p>
      <div role="group" aria-label="Sample briefs" className="filters">
        {examples.map(({ type }, index) => (
          <button key={type} aria-pressed={index === selected} onClick={() => setSelected(index)}>{type}</button>
        ))}
      </div>
      <div className="example" aria-live="polite">
        <div>
          <h3>{example.title}</h3>
          <p>{example.brief}</p>
          <h4>What I’d change</h4>
          <p>{example.task}</p>
          <h4>What I’d measure</h4>
          <p>{example.measure}</p>
        </div>
        <div className="snippet">
          <div className="query"><Search size={19} />{example.query}</div>
          <div className="caption">Original page title</div>
          <span>{example.before}</span>
          <ArrowDown size={23} />
          <div className="caption">Suggested page title</div>
          <strong>{example.after}</strong>
          <small>{example.path}</small>
        </div>
      </div>
    </section>
  );
}
