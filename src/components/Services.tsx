import { ChartNoAxesCombined, Check, MapPinned, NotebookPen, PanelsTopLeft, Plus, ScanSearch, TextSearch, ArrowDownRight } from 'lucide-react';
import { useCMSData } from '../context/useCMSData';

const icons = { MapPinned, ScanSearch, PanelsTopLeft, TextSearch, NotebookPen, ChartNoAxesCombined };

export function Services({ onSelectService }: { onSelectService: (title: string) => void }) {
  const { services } = useCMSData();
  return (
    <section id="services" className="section panel">
      <div className="wrap">
        <div className="label">Services</div>
        <h2>How I can help.</h2>
        <div className="service-grid">
          {services.map(service => {
            const Icon = icons[service.iconName as keyof typeof icons] || ScanSearch;
            return (
              <details key={service.id} className="service">
                <summary>
                  <span className="service-icons">
                    <Icon size={30} strokeWidth={1.65} /><Plus className="plus" size={20} />
                  </span>
                  <strong>{service.title}</strong>
                  <span>{service.shortDescription}</span>
                </summary>
                <ul>
                  {service.deliverables.map(item => <li key={item}><Check size={16} />{item}</li>)}
                </ul>
                <a className="inline-link" href="#contact" onClick={() => onSelectService(service.title)}>
                  Discuss this service <ArrowDownRight size={18} />
                </a>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}
