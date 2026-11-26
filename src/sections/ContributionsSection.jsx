import { useState } from 'react';
import { ExternalLink, GitPullRequest } from 'lucide-react';
import { contributions, contributionsMeta } from '../data/contributions';
import { SectionHeader } from '../components/SectionHeader';

const FILTER_GROUPS = [
  { id: 'all', label: 'All 10 PRs' },
  { id: 'accessibility', label: 'Accessibility & Motion' },
  { id: 'testing', label: 'Regression & Form Tests' },
  { id: 'dom', label: 'DOM, Media & JS Fixes' },
];

function matchesFilter(entry, filterId) {
  if (filterId === 'all') return true;
  if (filterId === 'accessibility') {
    return ['R18-T001', 'R18-T002', 'R18-T009'].includes(entry.taskId);
  }
  if (filterId === 'testing') {
    return ['R18-T003', 'R18-T004', 'R18-T005', 'R18-T010'].includes(entry.taskId);
  }
  if (filterId === 'dom') {
    return ['R18-T006', 'R18-T007', 'R18-T008'].includes(entry.taskId);
  }
  return true;
}

export function ContributionsSection() {
  const [activeFilter, setActiveFilter] = useState('all');
  const visibleEntries = contributions.filter((item) => matchesFilter(item, activeFilter));

  return (
    <section id="contributions" className="section" aria-labelledby="contributions-heading">
      <div className="container">
        <SectionHeader
          id="contributions-heading"
          number="03"
          kicker="HIGHEST-PRIORITY S&AI ASSESSMENT RECORD"
          title="S&AI OPEN-SOURCE CONTRIBUTIONS"
        />

        <div className="contrib-summary reveal-section">
          <div>
            <p className="section-kicker" style={{ marginBottom: '0.35rem' }}>
              TARGET REPOSITORY · {contributionsMeta.prRangeNote}
            </p>
            <p style={{ margin: 0, fontSize: '1.05rem', fontWeight: 500 }}>
              {contributionsMeta.organisation}/{contributionsMeta.repository} —{' '}
              <span style={{ color: 'var(--accent-mint)' }}>
                {contributionsMeta.totalVerified} / 10 Tasks Verified &amp; Submitted
              </span>
            </p>
          </div>
          <a
            href={contributionsMeta.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-btn link-btn--primary"
          >
            <GitPullRequest size={15} aria-hidden="true" />
            <span>Open Repository</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>

        <div className="contrib-filters" role="group" aria-label="Filter pull requests by focus area">
          {FILTER_GROUPS.map((group) => (
            <button
              key={group.id}
              type="button"
              className="filter-btn"
              aria-pressed={activeFilter === group.id}
              onClick={() => setActiveFilter(group.id)}
            >
              {group.label}
            </button>
          ))}
        </div>

        <div className="contrib-list">
          {visibleEntries.map((pr) => (
            <article key={pr.taskId} className="contrib-entry">
              <div className="contrib-entry__header">
                <div>
                  <div className="contrib-entry__ids">
                    <span className="pill pill--mint">{pr.taskId}</span>
                    <span className="pill">PR #{pr.prNumber}</span>
                    <span className="pill">{pr.status}</span>
                    <span className="pill">{pr.area}</span>
                  </div>
                  <h3 className="contrib-entry__title">{pr.title}</h3>
                </div>

                <a
                  href={pr.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-btn"
                  aria-label={`View PR #${pr.prNumber} (${pr.taskId}) on GitHub`}
                >
                  <span>PR #{pr.prNumber}</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>

              <div className="contrib-entry__grid">
                <div>
                  <p className="contrib-block__label">Problem Addressed</p>
                  <p className="contrib-block__text">{pr.problem}</p>
                </div>
                <div>
                  <p className="contrib-block__label">Changes Implemented</p>
                  <p className="contrib-block__text">{pr.changes}</p>
                </div>
                <div>
                  <p className="contrib-block__label">Why It Was Necessary</p>
                  <p className="contrib-block__text">{pr.whyNecessary}</p>
                </div>
              </div>

              <div className="contrib-entry__footer">
                <div className="tag-list" aria-label="Technical concepts">
                  {pr.concepts.map((concept) => (
                    <span key={concept} className="tag">
                      {concept}
                    </span>
                  ))}
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.73rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  Submitted {pr.submittedAt} · {pr.filesChanged.length} key files
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
