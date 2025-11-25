import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import RemoteContainer from './components/RemoteContainer';
import './App.css';

function Home() {
  return (
    <div>
      <h2>Welcome to Host App</h2>
      <p>This is a Micro-Frontend POC demonstrating isolation of different React versions.</p>
      <p>
        Use the <strong>User ID</strong> field in the header to set a user ID, then navigate to the 
        <Link to="/remote" className="link"> Remote</Link> page to see it passed to the remote app!
      </p>
    </div>
  );
}

function About() {
  return (
    <div>
      <h2>About</h2>
      <p>This is a Micro-Frontend POC demonstrating isolation of different React versions.</p>
      <p>
        <strong>Host:</strong> React 18
        <br />
        <strong>Remote:</strong> React 17
        <br />
        <strong>Architecture:</strong> Completely isolated, no shared dependencies!
      </p>
      <p>
        User ID set in the Home page is passed to the Remote app as a prop. The Remote app displays it in its Settings page.
      </p>
    </div>
  );
}

function RemotePage({ userId }: { userId: string }) {
  return (
    <div className="remote-page">
      <h2>Remote Component Page</h2>
      <p>The remote app (React 17) is loaded below. It reads the user ID from props.</p>
      <p><strong>Current User ID being passed:</strong> {userId}</p>
      <div className="remote-container-wrapper">
        <RemoteContainer userId={userId} />
      </div>
    </div>
  );
}

export default function App() {
  const [userId, setUserId] = useState('John Doe');
  const [newUserId, setNewUserId] = useState('');

  const handleChangeUserId = () => {
    if (newUserId.trim()) {
      setUserId(newUserId);
      setNewUserId('');
    }
  };

  return (
    <Router>
      <div className="app-container">
        <header className="app-header">
          <h1>Host App (React 18)</h1>
          <p>Micro-Frontend POC with Different React Versions</p>
          
          <div className="user-id-control">
            <label>User ID:</label>
            <input
              type="text"
              placeholder="Enter user ID"
              value={newUserId}
              onChange={(e) => setNewUserId(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleChangeUserId()}
              className="user-id-input"
            />
            <button
              onClick={handleChangeUserId}
              className="user-id-button"
            >
              Set
            </button>
            <span className="user-id-display"><strong>{userId}</strong></span>
          </div>

          <nav className="app-nav">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/about" className="nav-link">About</Link>
            <Link to="/remote" className="nav-link">Remote</Link>
          </nav>
        </header>

        <main className="app-main">
          <section className="host-section">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/remote" element={<RemotePage userId={userId} />} />
            </Routes>
          </section>
        </main>

        <footer className="app-footer">
          <p>Each app maintains its own React instance to avoid version conflicts</p>
        </footer>
      </div>
    </Router>
  );
}
