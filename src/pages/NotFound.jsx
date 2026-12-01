import { Link } from 'react-router-dom';
import { PageSeo } from '../seo/PageSeo.jsx';

export default function NotFound() {
  return (
    <>
      <PageSeo path="/404" robots="noindex" />
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">
            404
          </span>
          <h1>Page not found</h1>
          <p className="lede">
            The link may be old or typed incorrectly. Head back to the homepage, or message a shop to book pickup.
          </p>
          <h2 className="visually-hidden">Where to go next</h2>
          <div className="actions">
            <Link className="btn btn-primary" to="/">
              Home
            </Link>
            <Link className="btn btn-ghost" to="/contact">
              Contact
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
