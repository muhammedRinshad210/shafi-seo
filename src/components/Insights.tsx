import { Plus } from 'lucide-react';
import { useCMSData } from '../context/useCMSData';

export function Insights() {
  const { insights } = useCMSData();
  return (
    <section className="wrap section">
      <div className="label">Insights</div>
      <h2>SEO notes.</h2>
      {insights.filter(article => article.published).map(article => (
        <details className="question" key={article.id}>
          <summary>{article.title} <Plus className="plus" size={20} /></summary>
          {article.content.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </details>
      ))}
    </section>
  );
}
