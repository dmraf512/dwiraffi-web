import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Set dynamic canonical URL from current origin
if (typeof window !== 'undefined') {
  const currentUrl = window.location.origin + window.location.pathname;
  const canonicalLink = document.querySelector<HTMLLinkElement>("link[rel='canonical']");
  if (canonicalLink) {
    canonicalLink.href = currentUrl;
  }
}

createRoot(document.getElementById('root')!).render(<App />);

