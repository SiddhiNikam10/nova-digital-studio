import { createContext, useCallback, useContext, useRef, useState } from 'react';
import { X, CheckCircle2, AlertCircle, Info } from 'lucide-react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const idRef = useRef(0);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addToast = useCallback(
    ({ title, message, tone = 'accent', duration = 4000 }) => {
      const id = ++idRef.current;
      setToasts((prev) => [...prev.slice(-2), { id, title, message, tone }]);
      if (duration > 0) {
        window.setTimeout(() => {
          dismissToast(id);
        }, duration);
      }
      return id;
    },
    [dismissToast]
  );

  return (
    <ToastContext.Provider value={{ addToast, dismissToast }}>
      {children}
      <div className="toast-region" aria-live="polite" aria-atomic="true">
        {toasts.map((toast) => {
          const Icon =
            toast.tone === 'error'
              ? AlertCircle
              : toast.tone === 'success'
                ? CheckCircle2
                : Info;

          return (
            <div
              key={toast.id}
              className={`toast ${toast.tone === 'accent' ? 'toast--accent' : ''}`}
              role="status"
            >
              <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start' }}>
                <Icon
                  size={18}
                  style={{
                    flexShrink: 0,
                    marginTop: '2px',
                    color:
                      toast.tone === 'error'
                        ? 'var(--error)'
                        : toast.tone === 'success'
                          ? 'var(--success)'
                          : 'var(--accent-text)'
                  }}
                  aria-hidden="true"
                />
                <div>
                  {toast.title && (
                    <div style={{ fontWeight: 600, marginBottom: '0.15rem' }}>{toast.title}</div>
                  )}
                  {toast.message && (
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.84rem' }}>
                      {toast.message}
                    </div>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                  padding: '2px'
                }}
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return ctx;
}
