import { Link } from 'react-router-dom';
import { LOCATIONS } from '../seo/constants.js';
import {
  PRICES_UPDATED_LABEL,
  formatItemPrice,
  getPriceCategories,
} from '../content/prices.js';
import { PriceNote } from './PriceNote.jsx';

const NW = LOCATIONS.newWay;

/**
 * One semantic table for one category: caption, column headers with scope,
 * and a row header per item. The two-column layout fits phones without scrolling.
 *
 * @param {{ category: import('../content/prices.js').PriceCategory, captionSuffix?: string }} props
 */
export function PriceTable({ category, captionSuffix = `${NW.name} (F-10) standard rates, PKR` }) {
  return (
    <div className="price-card">
      <table className="price-table">
        <caption>
          {category.name}
          <span className="price-table-sub">{` — ${captionSuffix}`}</span>
        </caption>
        <thead>
          <tr>
            <th scope="col">Item</th>
            <th scope="col" className="price-table-amount">
              Standard rate
            </th>
          </tr>
        </thead>
        <tbody>
          {category.items.map((item) => (
            <tr key={item.id}>
              <th scope="row">{item.name}</th>
              <td className="price-table-amount">{formatItemPrice(item)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {category.note ? <p className="price-note">{category.note}</p> : null}
    </div>
  );
}

/**
 * Price tables plus the shared "updated / free pickup" line and one PriceNote below them.
 * Omit `categoryIds` for the full list.
 *
 * @param {object} props
 * @param {string[]} [props.categoryIds]
 * @param {string} [props.heading]
 * @param {string} [props.intro]
 * @param {boolean} [props.linkToFullList] show a link to the full list on /services
 * @param {string} [props.note] extra sentence shown under the tables
 * @param {string} [props.captionSuffix] shop named in each table caption
 * @param {object} [props.quoteShop] shop that receives the special-rate quote (default New Way)
 */
export function PriceSection({
  categoryIds,
  heading = 'Dry cleaning and laundry prices in Islamabad',
  intro,
  linkToFullList = false,
  note,
  captionSuffix,
  quoteShop,
}) {
  const categories = getPriceCategories(categoryIds);

  return (
    <section className="section price-section" id="prices" aria-labelledby="prices-heading">
      <div className="container">
        <div className="section-head">
          <div className="h-left">
            <span className="eyebrow">Standard rates</span>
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
            <PriceTable key={category.id} category={category} captionSuffix={captionSuffix} />
          ))}
        </div>
        <PriceNote shop={quoteShop} />
        {note || linkToFullList ? (
          <p className="price-note">
            {note ? `${note} ` : null}
            {linkToFullList ? (
              <Link to="/services#prices">See the full price list for every item</Link>
            ) : null}
            {linkToFullList ? '.' : null}
          </p>
        ) : null}
      </div>
    </section>
  );
}
