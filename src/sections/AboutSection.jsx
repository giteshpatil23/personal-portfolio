import { ExternalLink } from 'lucide-react';
import { profile } from '../data/profile';
import { SectionHeader } from '../components/SectionHeader';
import { DottedCircleCta } from '../components/DottedCircleCta';

export function AboutSection() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <SectionHeader
          id="about-heading"
          number="01"
          kicker="IDENTITY & ACADEMIC DIRECTION"
          title="ABOUT ME"
        />

        <div className="about-grid">
          <div className="reveal-section">
            <p className="about-lead">{profile.aboutLead}</p>
            {profile.aboutParagraphs.map((para, idx) => (
              <p key={idx} className="about-body">
                {para}
              </p>
            ))}

            <div style={{ marginTop: '1.75rem' }}>
              <DottedCircleCta
                href={profile.githubUrl}
                label="Explore GitHub Profile (@giteshpatil23)"
              />
            </div>

            <dl className="about-facts">
              {profile.quickFacts.map((fact) => (
                <div key={fact.label}>
                  <dt className="fact-item__label">{fact.label}</dt>
                  <dd className="fact-item__value" style={{ margin: 0 }}>
                    {fact.href ? (
                      <a href={fact.href} target="_blank" rel="noopener noreferrer">
                        {fact.value} <ExternalLink size={12} style={{ display: 'inline', verticalAlign: 'middle' }} />
                      </a>
                    ) : (
                      fact.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <aside className="about-focus reveal-section" aria-label="Areas of exploration">
            <p className="section-kicker" style={{ marginBottom: '0.75rem' }}>
              AREAS OF INTEREST &amp; EXPLORATION
            </p>
            <ul className="about-focus__list">
              {profile.coreFocusItems.map((item, index) => (
                <li key={item} className="about-focus__item">
                  <span className="about-focus__num">0{index + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
