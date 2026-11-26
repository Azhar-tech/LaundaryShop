const ROWS = [
  { id: 'a', items: ['Dry cleaning', 'Wash & fold', 'Steam press', 'Sofa cleaning', 'Carpet cleaning'] },
  { id: 'b', items: ['Free pickup & delivery', 'F-10 Idrees Market', 'G-15 Century Mall', 'Suits & sarees', 'Bridal wear'] },
];

/** Decorative crossed marquees; the same words appear as real content elsewhere on the page. */
export function HomeRibbons() {
  return (
    <div className="ribbons" aria-hidden="true">
      {ROWS.map((row) => (
        <div key={row.id} className={`ribbon ribbon-${row.id}`}>
          <div className="ribbon-track">
            {/* Two identical lists so the -50% loop is seamless. */}
            {[0, 1].map((copy) => (
              <ul key={copy}>
                {row.items.map((item) => (
                  <li key={item}>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
