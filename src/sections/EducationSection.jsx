import { ExternalLink } from 'lucide-react';
import { education } from '../data/education';
import { achievements } from '../data/achievements';
import { SectionHeader } from '../components/SectionHeader';

export function EducationSection() {
  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container">
        <SectionHeader
          id="education-heading"
          number="05"
          kicker="ACADEMIC FOUNDATION & VERIFIED MILESTONES"
          title="EDUCATION & ACHIEVEMENTS"
        />

        <div className="edu-ach-grid">
          <article className="edu-card reveal-section">
            <span className="pill pill--mint" style={{ marginBottom: '1rem' }}>
              {education.batch} · {education.currentYear}
            </span>
            <h3
              style={{
                margin: '0 0 0.35rem',
                fontFamily: 'var(--font-display)',
                fontSize: '1.55rem',
              }}
            >
              {education.institution}
            </h3>
            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
              {education.degree} — {education.programme}
            </p>
            <p style={{ margin: '0.35rem 0 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              {education.location} · Expected Graduation: {education.expectedGraduation}
            </p>

            <div className="edu-meta">
              <p className="contrib-block__label" style={{ margin: 0 }}>
                Current Academic Focus
              </p>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: '1.15rem',
                  color: 'var(--text-secondary)',
                  fontSize: '0.94rem',
                }}
              >
                {education.focusAreas.map((area) => (
                  <li key={area} style={{ marginBottom: '0.4rem' }}>
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <article className="ach-card reveal-section">
            <p className="section-kicker" style={{ marginBottom: '1.25rem' }}>
              TECHNICAL ACCOMPLISHMENTS &amp; PLACEHOLDERS
            </p>
            <div className="ach-list">
              {achievements.map((item) => (
                <div key={item.title} className="ach-item">
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      marginBottom: '0.4rem',
                    }}
                  >
                    <span className={item.verified ? 'pill pill--mint' : 'pill pill--placeholder'}>
                      {item.category}
                    </span>
                    {item.linkUrl && (
                      <a
                        href={item.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="skill-evidence"
                      >
                        <span>{item.linkLabel}</span>
                        <ExternalLink size={12} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  <h4 style={{ margin: '0.35rem 0', fontSize: '1.05rem' }}>{item.title}</h4>
                  <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
