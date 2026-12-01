import { Fragment, useMemo } from 'react';
import parse, { attributesToProps, domToReact } from 'html-react-parser';
import { Link } from 'react-router-dom';
import { LivingPhoto } from './components/LivingPhoto.jsx';
import { MapOnTap } from './components/MapOnTap.jsx';
import { PriceNote } from './components/PriceNote.jsx';

/** Map static HTML filenames to SPA paths (homepage markup still uses *.html links). */
function rewriteStaticLinks(html) {
  return html.replace(
    /href="(index|services|about|contact)\.html(#[^"]*)?"/g,
    (_, page, fragment = '') => {
      const path =
        page === 'index' ? '/' : page === 'services' ? '/services' : page === 'about' ? '/about' : '/contact';
      return `href="${path}${fragment || ''}"`;
    },
  );
}

/**
 * React components (price tables, reviews) can sit inside HTML-string pages. Put
 * `<!--slot:name-->` between two top-level sections and pass `slots={{ name: <Node /> }}`.
 */
const SLOT_RE = /<!--slot:([a-z0-9-]+)-->/g;

function splitSlots(html) {
  const parts = [];
  let last = 0;
  for (const match of html.matchAll(SLOT_RE)) {
    parts.push({ html: html.slice(last, match.index) });
    parts.push({ slot: match[1] });
    last = match.index + match[0].length;
  }
  parts.push({ html: html.slice(last) });
  return parts;
}

export function PageContent({ html, slots }) {
  const parts = useMemo(() => splitSlots(rewriteStaticLinks(html)), [html]);

  const options = {
    replace(domNode) {
      if (domNode.type !== 'tag') return undefined;
      if (domNode.name === 'div' && domNode.attribs?.class?.split(' ').includes('svc-visual-card')) {
        return <LivingPhoto {...attributesToProps(domNode.attribs)}>{domToReact(domNode.children, options)}</LivingPhoto>;
      }
      if (domNode.name === 'div' && domNode.attribs && 'data-price-note' in domNode.attribs) {
        return <PriceNote />;
      }
      if (domNode.name === 'div' && domNode.attribs?.['data-map-embed']) {
        const { style } = attributesToProps(domNode.attribs);
        return (
          <MapOnTap
            embed={domNode.attribs['data-map-embed']}
            title={domNode.attribs['data-map-title']}
            address={domNode.attribs['data-map-address']}
            className={domNode.attribs.class}
            style={style}
          />
        );
      }
      if (domNode.name !== 'a' || !domNode.attribs?.href) return undefined;
      const href = domNode.attribs.href;
      if (!(href.startsWith('/') && !href.startsWith('//'))) return undefined;

      const props = attributesToProps(domNode.attribs);
      delete props.href;

      return (
        <Link {...props} to={href}>
          {domToReact(domNode.children, options)}
        </Link>
      );
    },
  };

  return (
    <>
      {parts.map((part, index) => (
        <Fragment key={index}>
          {'slot' in part ? (slots?.[part.slot] ?? null) : parse(part.html, options)}
        </Fragment>
      ))}
    </>
  );
}
