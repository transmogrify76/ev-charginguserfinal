import React from 'react';

interface Props {
  onFailure: (message: string) => void;
  children: React.ReactNode;
}

interface State {
  failed: boolean;
}

class CameraErrorBoundary extends React.Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    this.props.onFailure(error.message || 'Camera failed to start.');
  }

  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

export default CameraErrorBoundary;
