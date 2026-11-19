import { Link } from 'react-router-dom';
import { LOCATIONS } from '../seo/constants.js';
import {
  PRICES_UPDATED_LABEL,
  formatPkr,
  getPriceCategories,
} from '../content/prices.js';

const NW = LOCATIONS.newWay;
const PW = LOCATIONS.pakway;

/**
 * One semantic table for one category: caption, column headers with scope,
 * and a row header per item. The two-column layout fits phones without scrolling.
 *
 * @param {{ category: import('../content/prices.js').PriceCategory }} props
 */
export function PriceTable({ category }) {
  return (
    <div className="price-card">
      <table className="price-table">
        <caption>
          {category.name}
          <span className="price-table-sub"> — {NW.name} (F-10), PKR</span>
        </caption>
        <thead>
          <tr>
            <th scope="col">Item</th>
            <th scope="col" className="price-table-amount">
              Price
            </th>
          </tr>
        </thead>
        <tbody>
          {category.items.map((item) => (
            <tr key={item.id}>
              <th scope="row">{item.name}</th>
              <td className="price-table-amount">{formatPkr(item.price)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Price tables plus the shared "updated / free pickup" line and the Pak Way caveat.
 * Omit `categoryIds` for the full list.
 *
 * @param {object} props
 * @param {string[]} [props.categoryIds]
 * @param {string} [props.heading]
 * @param {string} [props.intro]
 * @param {boolean} [props.linkToFullList] show a link to the full list on /services
 * @param {string} [props.note] extra sentence shown under the tables
 */
export function PriceSection({
  categoryIds,
  heading = 'Dry cleaning and laundry prices in Islamabad',
  intro,
  linkToFullList = false,
  note,
}) {
  const categories = getPriceCategories(categoryIds);

  return (
    <section className="section price-section" id="prices" aria-labelledby="prices-heading">
      <div className="container">
        <div className="section-head">
          <div className="h-left">
            <span className="eyebrow">Price list</span>
            <h2 id="prices-heading">{heading}</h2>
          </div>
          {intro ? (
            <p className="lede" style={{ maxWidth: '46ch' }}>
              {intro}
            </p>
          ) : null}
        </div>
        <p className="price-updated">
          <strong>{`Prices updated ${PRICES_UPDATED_LABEL}.`}</strong> Free pickup &amp; delivery.
        </p>
        <div className="price-grid">
          {categories.map((category) => (
            <PriceTable key={category.id} category={category} />
          ))}
        </div>
        <p className="price-note">
          {note ? `${note} ` : null}
          {`These are ${NW.name} (F-10) prices. Pak Way prices may differ, call to confirm: `}
          <a href={`tel:${PW.phone}`}>{PW.phoneDisplay}</a>.
          {linkToFullList ? (
            <>
              {' '}
              <Link to="/services#prices">See the full price list for every item</Link>.
            </>
          ) : null}
        </p>
      </div>
    </section>
  );
}
