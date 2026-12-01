/**
 * Route table. Each page is a dynamic import, so Vite builds one JS chunk per page and a visitor
 * downloads only the page they open (plus the shared layout).
 *
 * entry-server loads every page up front for prerendering. entry-client loads the current page
 * before hydrating, so the first render matches the prerendered HTML, and lazy-loads the rest.
 */
export const ROUTES = [
  { path: '/', load: () => import('./pages/Home.jsx') },
  { path: '/about', load: () => import('./pages/About.jsx') },
  { path: '/blog', load: () => import('./pages/Blog.jsx') },
  { path: '/blog/:slug', load: () => import('./pages/BlogPost.jsx') },
  { path: '/contact', load: () => import('./pages/Contact.jsx') },
  { path: '/services', load: () => import('./pages/Services.jsx') },
  { path: '/new-way-dry-cleaners-f10', load: () => import('./pages/NewWayLocation.jsx') },
  { path: '/pak-way-dry-cleaners-g15', load: () => import('./pages/PakwayLocation.jsx') },
  { path: '/pickup-areas', load: () => import('./pages/PickupAreas.jsx') },
  { path: '/laundry-service-islamabad', load: () => import('./pages/LaundryServiceIslamabad.jsx') },
  { path: '/dry-cleaning-islamabad', load: () => import('./pages/DryCleaningIslamabad.jsx') },
  { path: '/ironing-service-islamabad', load: () => import('./pages/IroningServiceIslamabad.jsx') },
  { path: '/sofa-cleaning-islamabad', load: () => import('./pages/SofaCleaningIslamabad.jsx') },
  { path: '/carpet-cleaning-islamabad', load: () => import('./pages/CarpetCleaningIslamabad.jsx') },
  { path: '/blanket-quilt-cleaning-islamabad', load: () => import('./pages/BlanketQuiltCleaningIslamabad.jsx') },
  { path: '/laundry-near-me-islamabad', load: () => import('./pages/LaundryNearMeIslamabad.jsx') },
  { path: '/dry-cleaners-near-me-islamabad', load: () => import('./pages/DryCleanersNearMeIslamabad.jsx') },
  { path: '/404', load: () => import('./pages/NotFound.jsx') },
  { path: '*', load: () => import('./pages/NotFound.jsx') },
];
