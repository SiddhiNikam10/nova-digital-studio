import { Component } from 'react';
import { Button } from './Button';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'An unexpected rendering error occurred.'
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="container" style={{ paddingBlock: '6rem', textAlign: 'center' }}>
          <span className="badge badge--error" style={{ marginBottom: '1rem' }}>
            RENDER RECOVERY
          </span>
          <h1 style={{ fontSize: 'var(--text-2xl)', marginBottom: '1rem' }}>
            Something went wrong while displaying this view.
          </h1>
          <p className="text-secondary" style={{ maxWidth: '48ch', marginInline: 'auto', marginBottom: '1.75rem' }}>
            {this.state.errorMessage}
          </p>
          <Button
            variant="primary"
            onClick={() => {
              this.setState({ hasError: false, errorMessage: '' });
              window.location.assign('/');
            }}
          >
            Return to Home
          </Button>
        </main>
      );
    }

    return this.props.children;
  }
}
