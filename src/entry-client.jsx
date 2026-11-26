import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App.jsx';
import { loadAnalytics } from './analytics.js';
import './site.css';
import './motion.css';
import './home.css';
import './hero.css';

loadAnalytics();

hydrateRoot(
  document.getElementById('root'),
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>,
);
