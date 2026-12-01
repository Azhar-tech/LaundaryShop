import { StrictMode, lazy } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { BrowserRouter, matchRoutes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App.jsx';
import { ROUTES } from './routes.js';
import { loadAnalytics } from './analytics.js';
import './site.css';
import './motion.css';
import './home.css';
import './hero.css';

loadAnalytics();

/** Load the current page's chunk first, so hydration renders the same tree as the prerendered HTML. */
async function start() {
  const current = matchRoutes(ROUTES, window.location.pathname)?.at(-1)?.route;
  const currentModule = current ? await current.load() : null;

  const pages = {};
  for (const route of ROUTES) {
    pages[route.path] = route === current ? currentModule.default : lazy(route.load);
  }

  hydrateRoot(
    document.getElementById('root'),
    <StrictMode>
      <HelmetProvider>
        <BrowserRouter>
          <App pages={pages} />
        </BrowserRouter>
      </HelmetProvider>
    </StrictMode>,
  );
}

start();
