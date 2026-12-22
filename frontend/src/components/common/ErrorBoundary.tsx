import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Đã xảy ra sự cố không mong muốn.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24 }}>
          <div className="card col" style={{ maxWidth: 460, padding: 28, alignItems: 'center', textAlign: 'center', gap: 14 }}>
            <img
              src="/assets/illustrations/gogo-empty.svg"
              alt="Gogo LinguaGo"
              className="gogo-banner-img"
              style={{ width: 92, height: 92 }}
            />
            <h2 style={{ margin: 0 }}>Rất tiếc, trang gặp sự cố hiển thị</h2>
            <p className="muted" style={{ fontSize: '0.9rem', margin: 0 }}>
              {this.state.errorMessage}
            </p>
            <div className="row" style={{ gap: 10, marginTop: 4 }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => window.location.reload()}
              >
                Tải lại trang
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  this.setState({ hasError: false, errorMessage: '' });
                  window.location.hash = '#/app';
                }}
              >
                Về Tổng quan
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
