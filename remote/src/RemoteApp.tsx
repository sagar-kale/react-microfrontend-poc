import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './RemoteApp.css';

interface RemoteAppProps {
  'user-id'?: string;
  theme?: string;
}

// Dashboard Page
function Dashboard(props: RemoteAppProps) {
  const [count, setCount] = useState(0);
  const userId = props['user-id'] || 'Not Set';

  return (
    <div className="remote-content">
      <div className="remote-header">
        <h3>Remote Dashboard (React 17)</h3>
      </div>

      <div className="interactive-section">
        <h4>User Information</h4>

        <div className="input-group">
          <label htmlFor="userId">User ID (from Host):</label>
          <input
            id="userId"
            type="text"
            value={userId}
            readOnly
            className="text-input readonly"
            placeholder="User ID"
          />
        </div>

        <div className="counter-section">
          <h4>Counter Demo</h4>
          <p>Counter: <strong>{count}</strong></p>
          <div className="button-group">
            <button onClick={() => setCount(count + 1)} className="btn btn-primary">
              Increment
            </button>
            <button onClick={() => setCount(count - 1)} className="btn btn-secondary">
              Decrement
            </button>
            <button onClick={() => setCount(0)} className="btn btn-danger">
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Settings Page
function Settings(props: RemoteAppProps) {
  const userId = props['user-id'] || 'Not Set';

  return (
    <div className="remote-content">
      <h3>Remote Settings</h3>
      <div className="info-section">
        <h4>User Information (from Host)</h4>
        <p><strong>User ID:</strong> {userId}</p>
      </div>
      <div className="info-section">
        <h4>App Configuration</h4>
        <p><strong>React Version:</strong> 17.x</p>
        <p><strong>Build Tool:</strong> Vite</p>
        <p><strong>Language:</strong> TypeScript</p>
      </div>
    </div>
  );
}

// About Page
function About() {
  return (
    <div className="remote-content">
      <h3>About Remote App</h3>
      <div className="isolation-note">
        <p>
          ℹ️ This remote app is isolated in its own React instance (React 17),
          completely separate from the host application (React 18). No version conflicts!
        </p>
        <p>
          This demonstrates a true micro-frontend architecture where:
        </p>
        <ul>
          <li>Parent (Host) uses React 18</li>
          <li>Child (Remote) uses React 17</li>
          <li>Communication happens via Web Component attributes</li>
          <li>Each app has its own router and routing state</li>
        </ul>
      </div>
    </div>
  );
}

/**
 * Remote App Component (React 17)
 * 
 * This app demonstrates:
 * - React 17 with React Router v6
 * - Independent routing inside the remote app
 * - Props passed from parent via Web Component attributes
 * - Complete isolation from host application
 */
export default function RemoteApp(props: RemoteAppProps) {
  return (
    <Router basename="/remote">
      <div className="remote-app">
        <nav className="remote-nav">
          <Link to="/" className="remote-nav-link">Dashboard</Link>
          <Link to="/settings" className="remote-nav-link">Settings</Link>
          <Link to="/about" className="remote-nav-link">About</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Dashboard {...props} />} />
          <Route path="/settings" element={<Settings {...props} />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </Router>
  );
}
