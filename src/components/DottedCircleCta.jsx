import { ArrowRight } from 'lucide-react';

const DOTS = Array.from({ length: 20 }, (_, idx) => {
  const angle = (idx / 20) * Math.PI * 2 - Math.PI / 2;
  const cx = (57.04 + Math.cos(angle) * 54.5).toFixed(2);
  const cy = (57.04 + Math.sin(angle) * 54.5).toFixed(2);
  return { cx, cy };
});

/**
 * Rotating dotted-circle CTA inspired by Terradactyl's signature CtaDottedBig / CtaDottedSmall.
 */
export function DottedCircleCta({ href, label, big = false, onClick }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`cta-dotted ${big ? 'cta-dotted--big' : ''}`}
      aria-label={label}
    >
      <span className="cta-dotted__ring" aria-hidden="true">
        <svg className="cta-dotted__dots" viewBox="0 0 114.07 114.07">
          {DOTS.map((dot, i) => (
            <circle key={i} cx={dot.cx} cy={dot.cy} r="1.8" />
          ))}
        </svg>
        <span className="cta-dotted__inner-circle" />
        <ArrowRight className="cta-dotted__arrow" />
      </span>
      <span className="cta-dotted__label">{label}</span>
    </a>
  );
}
