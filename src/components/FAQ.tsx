import { Plus } from 'lucide-react';
import { useCMSData } from '../context/useCMSData';

export function FAQ() {
  const { faqItems } = useCMSData();
  return (
    <section id="faq" className="section wrap split">
      <div>
        <div className="label">FAQ</div>
        <h2>Before we start.</h2>
      </div>
      <div>
        {faqItems.map(item => (
          <details className="question" key={item.id}>
            <summary>{item.question}<Plus size={20} className="plus" /></summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
