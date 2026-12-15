import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { SERVICES } from '../data/services';
import { validateContactField, validateContactForm } from '../utils/validation';
import { useToast } from '../context/ToastContext';
import { Button } from './Button';

const BUDGET_RANGES = [
  '$2,000 – $5,000 (Demo Range)',
  '$5,000 – $12,000 (Demo Range)',
  '$12,000 – $25,000 (Demo Range)',
  'Ongoing Retainer / Optimization'
];

export function ContactForm({ preselectedService }) {
  const { addToast } = useToast();
  const [values, setValues] = useState({
    fullName: '',
    email: '',
    projectType: preselectedService || SERVICES[0].title,
    budget: BUDGET_RANGES[0],
    description: ''
  });
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [simulateFailure, setSimulateFailure] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, projectType: preselectedService }));
    }
  }, [preselectedService]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (touched[name]) {
      const fieldError = validateContactField(name, value);
      setErrors((prev) => ({ ...prev, [name]: fieldError }));
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldError = validateContactField(name, value);
    setErrors((prev) => ({ ...prev, [name]: fieldError }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validateContactForm(values);
    setTouched({
      fullName: true,
      email: true,
      projectType: true,
      budget: true,
      description: true
    });
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      addToast({
        tone: 'error',
        title: 'Validation check',
        message: 'Please fix the highlighted fields before submitting.'
      });
      return;
    }

    setStatus('loading');

    try {
      if (SITE_CONFIG.contactEndpoint && !simulateFailure) {
        const response = await fetch(SITE_CONFIG.contactEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values)
        });
        if (!response.ok) {
          throw new Error('Server rejected the submission.');
        }
        setStatus('success');
        addToast({
          tone: 'success',
          title: 'Inquiry submitted',
          message: 'Your project brief was sent to the configured endpoint.'
        });
        return;
      }

      // Safe local demonstration delay when no backend endpoint is configured
      await new Promise((resolve) => window.setTimeout(resolve, 800));

      if (simulateFailure) {
        throw new Error('Simulated network failure for demo testing.');
      }

      setStatus('success');
      addToast({
        tone: 'accent',
        title: 'Demo form validated',
        message: 'Validated locally in Demo Mode (no email transmitted).'
      });
    } catch {
      setStatus('error');
      addToast({
        tone: 'error',
        title: 'Submission failed (Demo)',
        message: 'You can inspect the accessible error state or retry.'
      });
    }
  };

  const handleReset = () => {
    setValues({
      fullName: '',
      email: '',
      projectType: preselectedService || SERVICES[0].title,
      budget: BUDGET_RANGES[0],
      description: ''
    });
    setTouched({});
    setErrors({});
    setStatus('idle');
  };

  const hasEndpoint = Boolean(SITE_CONFIG.contactEndpoint);

  return (
    <div className="contact-card">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          marginBottom: '1.35rem',
          paddingBottom: '1rem',
          borderBottom: '1px solid var(--border)'
        }}
      >
        <span className="badge badge--accent">
          {hasEndpoint ? 'LIVE ENDPOINT CONNECTED' : 'SAFE DEMO MODE · CLIENT VALIDATION'}
        </span>

        <label
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            fontSize: '0.76rem',
            color: 'var(--text-secondary)',
            cursor: 'pointer'
          }}
        >
          <input
            type="checkbox"
            checked={simulateFailure}
            onChange={(e) => setSimulateFailure(e.target.checked)}
          />
          <span>Simulate network error</span>
        </label>
      </div>

      <form onSubmit={handleSubmit} noValidate aria-label="Project inquiry form">
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="contact-fullName" className="form-label">
              Full Name *
            </label>
            <input
              id="contact-fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="e.g. Aarav Kulkarni"
              value={values.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'error-fullName' : undefined}
              className={`form-control ${
                errors.fullName
                  ? 'form-control--error'
                  : touched.fullName && values.fullName
                    ? 'form-control--valid'
                    : ''
              }`}
            />
            {errors.fullName && (
              <span id="error-fullName" className="form-error" role="alert">
                <AlertCircle size={14} aria-hidden="true" />
                <span>{errors.fullName}</span>
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="contact-email" className="form-label">
              Email Address *
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'error-email' : undefined}
              className={`form-control ${
                errors.email
                  ? 'form-control--error'
                  : touched.email && values.email
                    ? 'form-control--valid'
                    : ''
              }`}
            />
            {errors.email && (
              <span id="error-email" className="form-error" role="alert">
                <AlertCircle size={14} aria-hidden="true" />
                <span>{errors.email}</span>
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="contact-projectType" className="form-label">
              Project Type *
            </label>
            <select
              id="contact-projectType"
              name="projectType"
              value={values.projectType}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.projectType)}
              className="form-control"
            >
              {SERVICES.map((service) => (
                <option key={service.id} value={service.title}>
                  {service.number} · {service.title}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="contact-budget" className="form-label">
              Estimated Budget *
            </label>
            <select
              id="contact-budget"
              name="budget"
              value={values.budget}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.budget)}
              className="form-control"
            >
              {BUDGET_RANGES.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field form-field--full">
            <label htmlFor="contact-description" className="form-label">
              Project Description *
            </label>
            <textarea
              id="contact-description"
              name="description"
              placeholder="Outline your goals, target timeline, and key features..."
              value={values.description}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.description)}
              aria-describedby={errors.description ? 'error-description' : undefined}
              className={`form-control ${
                errors.description
                  ? 'form-control--error'
                  : touched.description && values.description
                    ? 'form-control--valid'
                    : ''
              }`}
            />
            {errors.description && (
              <span id="error-description" className="form-error" role="alert">
                <AlertCircle size={14} aria-hidden="true" />
                <span>{errors.description}</span>
              </span>
            )}
          </div>
        </div>

        {status === 'success' && (
          <div
            className="form-banner form-banner--success"
            role="status"
            style={{ marginTop: '1.15rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}
          >
            <CheckCircle2 size={18} style={{ color: 'var(--success)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
            <div>
              <strong>
                {hasEndpoint
                  ? 'Brief submitted successfully.'
                  : 'Demo validation succeeded (no email sent).'}
              </strong>
              <p className="text-secondary" style={{ marginTop: '0.25rem', fontSize: '0.84rem' }}>
                {hasEndpoint
                  ? `Thank you, ${values.fullName}. Your inquiry for ${values.projectType} was transmitted.`
                  : `All fields for "${values.projectType}" passed validation. Because VITE_CONTACT_ENDPOINT is not configured, no external email was sent.`}
              </p>
            </div>
          </div>
        )}

        {status === 'error' && (
          <div
            className="form-banner form-banner--error"
            role="alert"
            style={{ marginTop: '1.15rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}
          >
            <AlertCircle size={18} style={{ color: 'var(--error)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
            <div>
              <strong>Unable to send inquiry.</strong>
              <p className="text-secondary" style={{ marginTop: '0.25rem', fontSize: '0.84rem' }}>
                {simulateFailure
                  ? 'Simulated network error active. Uncheck "Simulate network error" and submit again to test the success state.'
                  : 'The submission endpoint returned an error. Please try again or email directly.'}
              </p>
            </div>
          </div>
        )}

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.85rem',
            marginTop: '1.35rem'
          }}
        >
          <Button type="submit" variant="primary" size="lg" isLoading={status === 'loading'}>
            <Send size={16} aria-hidden="true" />
            <span>{status === 'loading' ? 'Validating & Sending...' : 'Send Project Brief'}</span>
          </Button>

          {status !== 'idle' && (
            <Button type="button" variant="ghost" size="sm" onClick={handleReset}>
              Reset Form
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
