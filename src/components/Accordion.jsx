import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export function Accordion({ items, defaultOpenId = null }) {
  const [openId, setOpenId] = useState(defaultOpenId);

  const toggleItem = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <div className="accordion">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `accordion-panel-${item.id}`;
        const triggerId = `accordion-trigger-${item.id}`;

        return (
          <div key={item.id} className="accordion-item">
            <button
              id={triggerId}
              type="button"
              className="accordion-item__trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggleItem(item.id)}
            >
              <span>{item.question}</span>
              <span
                style={{
                  display: 'inline-flex',
                  color: isOpen ? 'var(--accent-text)' : 'var(--text-secondary)',
                  flexShrink: 0
                }}
                aria-hidden="true"
              >
                {isOpen ? <Minus size={18} /> : <Plus size={18} />}
              </span>
            </button>

            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                className="accordion-item__content"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
