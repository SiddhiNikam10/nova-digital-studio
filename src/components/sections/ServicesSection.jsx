import { useState } from 'react';
import { ArrowUpRight, Check, Plus } from 'lucide-react';
import { SERVICES } from '../../data/services';
import { Button } from '../Button';

export function ServicesSection({ onSelectService }) {
  const [openId, setOpenId] = useState(SERVICES[0].id);

  const toggleService = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="services" className="section" aria-labelledby="services-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">02 / Capabilities</span>
            <h2 id="services-heading" className="section-title">
              Services structured for clarity, speed, and longevity.
            </h2>
          </div>
          <p className="section-lead">
            Select any capability below to inspect deliverables and technology
            tags, or pre-select it directly inside the project inquiry form.
          </p>
        </div>

        <div className="services-list">
          {SERVICES.map((service) => {
            const isOpen = openId === service.id;
            const panelId = `service-panel-${service.id}`;
            const triggerId = `service-trigger-${service.id}`;

            return (
              <div
                key={service.id}
                className={`service-row ${isOpen ? 'service-row--open' : ''}`}
              >
                <button
                  id={triggerId}
                  type="button"
                  className="service-row__trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleService(service.id)}
                >
                  <span className="service-row__num">{service.number}</span>
                  <span className="service-row__title">{service.title}</span>
                  <span className="service-row__summary">{service.summary}</span>
                  <span className="service-row__icon" aria-hidden="true">
                    <Plus size={18} />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className="service-row__panel"
                  >
                    <div className="service-row__details">
                      <div>
                        <div className="tag-list" style={{ marginBottom: '0.85rem' }}>
                          {service.tags.map((tag) => (
                            <span key={tag} className="tag">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <p className="mono text-secondary" style={{ fontSize: '0.75rem' }}>
                          {service.timeline}
                        </p>
                        <ul className="service-row__deliverables">
                          {service.deliverables.map((item) => (
                            <li key={item}>
                              <Check size={14} style={{ color: 'var(--accent-text)' }} aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => onSelectService(service.title)}
                      >
                        <span>Inquire About This</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
