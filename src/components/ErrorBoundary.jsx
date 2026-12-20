import { Component } from 'react';
import Button from './ui/Button';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo);
    if (window.Sentry) {
      window.Sentry.captureException(error, { extra: errorInfo });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex items-center justify-center bg-sand-50 px-4">
          <div className="motion-page max-w-md w-full bg-white p-10 rounded-panel text-center border border-sand-200">
            <h2 className="display text-2xl sm:text-3xl text-ocean-900 mb-4">Something went wrong</h2>
            <p className="text-stone-600 mb-8 leading-relaxed font-medium">
              An unexpected error occurred. Please try refreshing the page.
            </p>
            <Button type="button" variant="primary" onClick={() => window.location.reload()}>
              Refresh page
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
