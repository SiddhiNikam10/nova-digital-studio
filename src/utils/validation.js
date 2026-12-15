/**
 * Pure ES6+ Form Validation Utilities
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactField(name, value) {
  const trimmed = typeof value === 'string' ? value.trim() : '';

  switch (name) {
    case 'fullName':
      if (!trimmed) return 'Please enter your full name.';
      if (trimmed.length < 2) return 'Name must be at least 2 characters.';
      return '';

    case 'email':
      if (!trimmed) return 'Please enter your email address.';
      if (!EMAIL_PATTERN.test(trimmed)) return 'Please enter a valid email address (e.g. name@domain.com).';
      return '';

    case 'projectType':
      if (!trimmed) return 'Please select a project type.';
      return '';

    case 'budget':
      if (!trimmed) return 'Please select an estimated budget range.';
      return '';

    case 'description':
      if (!trimmed) return 'Please share a brief description of your project.';
      if (trimmed.length < 15) {
        return `Please add at least 15 characters (${trimmed.length}/15).`;
      }
      return '';

    default:
      return '';
  }
}

export function validateContactForm(values) {
  const fields = ['fullName', 'email', 'projectType', 'budget', 'description'];
  const errors = {};

  for (const field of fields) {
    const message = validateContactField(field, values[field]);
    if (message) {
      errors[field] = message;
    }
  }

  return errors;
}
