import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App.jsx';
import { ROUTES } from './routes.js';

let pagesPromise;

/** Every page, loaded once. The server renders real components (no lazy) so the HTML is complete. */
function loadPages() {
  pagesPromise ??= Promise.all(ROUTES.map((route) => route.load())).then((modules) =>
    Object.fromEntries(ROUTES.map((route, i) => [route.path, modules[i].default])),
  );
  return pagesPromise;
}

/** @param {string} url pathname, e.g. `/` or `/blog/slug` */
export async function render(url) {
  const pages = await loadPages();
  const helmetContext = {};
  const html = renderToString(
    <StrictMode>
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <App pages={pages} />
        </StaticRouter>
      </HelmetProvider>
    </StrictMode>,
  );
  return { html, helmet: helmetContext.helmet };
}
