import React from 'react';
import ReactDOM from 'react-dom';
import RemoteApp from './RemoteApp';

/**
 * Custom Element class to host the React 17 application.
 * This wraps the remote React app in a native Web Component for true isolation.
 */
class RemoteAppElement extends HTMLElement {
  private mountPoint: HTMLDivElement | null = null;

  connectedCallback() {
    // Create a mount point inside the custom element
    this.mountPoint = document.createElement('div');
    this.appendChild(this.mountPoint);

    // Read attributes from the element and convert to props
    const props: Record<string, string> = {};
    for (const attr of this.attributes) {
      props[attr.name] = attr.value;
    }

    // Initialize this remote app's React 17 instance with props
    ReactDOM.render(<RemoteApp {...props} />, this.mountPoint);
  }

  disconnectedCallback() {
    // Clean up the React instance to avoid memory leaks
    if (this.mountPoint) {
      ReactDOM.unmountComponentAtNode(this.mountPoint);
    }
  }

  // Define which attributes to observe for updates
  static get observedAttributes() {
    return ['user-id', 'theme'];
  }

  attributeChangedCallback() {
    // Re-render on attribute changes
    if (this.mountPoint) {
      const props: Record<string, string> = {};
      for (const attr of this.attributes) {
        props[attr.name] = attr.value;
      }
      ReactDOM.render(<RemoteApp {...props} />, this.mountPoint);
    }
  }
}

/**
 * Function to be called by the host to register the Web Component element.
 * This ensures the custom element is defined only once.
 */
export const defineRemoteElement = () => {
  if (!customElements.get('remote-app-element')) {
    customElements.define('remote-app-element', RemoteAppElement);
  }
};

// Default export for Module Federation
export default { defineRemoteElement };
