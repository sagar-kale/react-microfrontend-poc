import React from 'react';
import ReactDOM from 'react-dom';
import RemoteApp from './RemoteApp';
import './index.css';

// Only render if running standalone (not loaded as remote module)
const root = document.getElementById('root');
if (root) {
  ReactDOM.render(
    <React.StrictMode>
      <RemoteApp />
    </React.StrictMode>,
    root,
  );
}
