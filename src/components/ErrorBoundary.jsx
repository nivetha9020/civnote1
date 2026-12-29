import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  handleReload = () => {
    window.location.reload();
  };

  handleReset = () => {
    try {
      localStorage.removeItem('civnote_data_v1');
    } catch {
      // Ignore
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'grid',
            placeItems: 'center',
            padding: 24,
            background: '#f3f7fc',
            color: '#0b2545',
            fontFamily: 'Plus Jakarta Sans, sans-serif',
          }}
        >
          <div
            style={{
              maxWidth: 440,
              width: '100%',
              background: '#fff',
              border: '1px solid #d8e5f3',
              borderRadius: 20,
              padding: 28,
              textAlign: 'center',
              boxShadow: '0 14px 34px rgba(11,37,69,0.1)',
            }}
          >
            <AlertTriangle size={38} color="#c0392b" style={{ marginBottom: 12 }} />
            <h1 style={{ fontSize: '1.3rem', margin: '0 0 8px' }}>Something went wrong</h1>
            <p style={{ fontSize: '0.9rem', color: '#37506e', margin: '0 0 18px', lineHeight: 1.5 }}>
              {this.state.message}
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                onClick={this.handleReload}
                style={{
                  padding: '10px 16px',
                  borderRadius: 10,
                  background: '#2578c9',
                  color: '#fff',
                  fontWeight: 600,
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                Reload App
              </button>
              <button
                onClick={this.handleReset}
                style={{
                  padding: '10px 16px',
                  borderRadius: 10,
                  background: '#fde8e6',
                  color: '#c0392b',
                  fontWeight: 600,
                  border: 'none',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <RotateCcw size={15} /> Reset Data
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
