import { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Layout } from './Layout.jsx';
import { ROUTES } from './routes.js';

/**
 * @param {{ pages: Record<string, import('react').ComponentType> }} props
 *   one component per ROUTES path: the real page on the server and for the current URL in the
 *   browser, React.lazy for every other page. The Suspense boundary sits in the same place on
 *   both sides, so hydration matches.
 */
export default function App({ pages }) {
  return (
    <Routes>
      <Route element={<Layout />}>
        {ROUTES.map(({ path }) => {
          const Page = pages[path];
          return (
            <Route
              key={path}
              path={path}
              element={
                <Suspense fallback={null}>
                  <Page />
                </Suspense>
              }
            />
          );
        })}
      </Route>
    </Routes>
  );
}
