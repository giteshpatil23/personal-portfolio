import { ExternalLink } from 'lucide-react';
import { skillCategories, skillStatusLegend } from '../data/skills';
import { SectionHeader } from '../components/SectionHeader';

const STATUS_BADGE = {
  demonstrated: { label: 'Demonstrated', className: 'pill pill--mint' },
  developing: { label: 'Developing', className: 'pill' },
  interest: { label: 'Interest', className: 'pill' },
};

export function SkillsSection() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <SectionHeader
          id="skills-heading"
          number="02"
          kicker="EVIDENCE-BACKED CAPABILITIES"
          title="TECHNICAL SKILLS"
        />

        <div className="skills-legend reveal-section" aria-label="Skill maturity legend">
          {skillStatusLegend.map((item) => (
            <span
              key={item.key}
              className={item.key === 'demonstrated' ? 'pill pill--mint' : 'pill'}
            >
              {item.label}
            </span>
          ))}
        </div>

        <div className="skills-grid">
          {skillCategories.map((cat, idx) => (
            <article
              key={cat.id}
              className={`skill-card reveal-section ${
                idx === skillCategories.length - 1 ? 'skill-card--wide' : ''
              }`}
            >
              <div className="skill-card__head">
                <h3 className="skill-card__title">{cat.title}</h3>
                <span className="skill-card__index">{cat.index}</span>
              </div>
              <p className="skill-card__desc">{cat.description}</p>

              <div className="skill-items">
                {cat.items.map((skill) => {
                  const badge = STATUS_BADGE[skill.status] || STATUS_BADGE.developing;
                  return (
                    <div key={skill.name} className="skill-row">
                      <div className="skill-row__top">
                        <span className="skill-row__name">{skill.name}</span>
                        <span className={badge.className}>{badge.label}</span>
                      </div>
                      <p className="skill-row__context">{skill.context}</p>
                      {skill.evidenceUrl && (
                        <a
                          href={skill.evidenceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="skill-evidence"
                        >
                          <span>Evidence: {skill.evidenceLabel}</span>
                          <ExternalLink size={12} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
