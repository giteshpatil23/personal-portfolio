/**
 * Terradactyl-style superscript numbered section heading.
 */
export function SectionHeader({ number, kicker, title, id }) {
  return (
    <header className="section-head reveal-section">
      {kicker && <p className="section-kicker">{kicker}</p>}
      <h2 id={id} className="section-title">
        <sup>{number}</sup>
        <span>{title}</span>
      </h2>
    </header>
  );
}
