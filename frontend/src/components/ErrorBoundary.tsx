import { Component, type ErrorInfo, type ReactNode } from 'react';
import { ServerErrorPage } from '../pages/ErrorPages';

interface State {
  hasError: boolean;
}

/** Global React error boundary rendering exact S29 500 screen. */
export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Keep console clean of sensitive tokens/state; real error reporting arrives in Step 10.
  }

  render() {
    if (this.state.hasError) {
      return (
        <ServerErrorPage
          onRetry={() => {
            this.setState({ hasError: false });
            window.location.href = '/';
          }}
        />
      );
    }
    return this.props.children;
  }
}
