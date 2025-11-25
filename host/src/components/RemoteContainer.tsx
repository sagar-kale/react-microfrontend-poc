import { useEffect, useRef } from 'react';

interface RemoteContainerProps {
  userId?: string;
  theme?: string;
}

export default function RemoteContainer({ userId = '12345', theme = 'light' }: RemoteContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const elementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const loadRemoteElement = async () => {
      try {
        const module = await import('remote_app/RemoteElement') as any;
        const defineRemoteElement = module.default?.defineRemoteElement || module.defineRemoteElement;
        if (typeof defineRemoteElement === 'function') {
          defineRemoteElement();

          if (containerRef.current && !elementRef.current) {
            const remoteElement = document.createElement('remote-app-element');
            remoteElement.setAttribute('user-id', userId);
            remoteElement.setAttribute('theme', theme);
            containerRef.current.appendChild(remoteElement);
            elementRef.current = remoteElement;
          }
        } else {
          throw new Error('defineRemoteElement is not a function');
        }
      } catch (error) {
        console.error('Failed to load remote app:', error);
      }
    };

    loadRemoteElement();

    return () => {
      if (elementRef.current && containerRef.current) {
        containerRef.current.removeChild(elementRef.current);
        elementRef.current = null;
      }
    };
  }, []);

  // Update the attribute when userId changes (will trigger attributeChangedCallback)
  useEffect(() => {
    if (elementRef.current) {
      elementRef.current.setAttribute('user-id', userId);
      elementRef.current.setAttribute('theme', theme);
    }
  }, [userId, theme]);

  return (
    <div ref={containerRef} style={{ width: '100%', minHeight: '500px' }} />
  );
}
