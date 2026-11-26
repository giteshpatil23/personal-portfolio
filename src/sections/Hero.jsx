import { profile } from '../data/profile';
import { DottedCircleCta } from '../components/DottedCircleCta';

export function Hero() {
  return (
    <section id="top" className="hero" aria-label="Introduction">
      <div className="container hero__grid">
        <div>
          <p className="hero__eyebrow hero-reveal">{profile.heroEyebrow}</p>
          <h1 className="hero__title hero-reveal">
            {profile.heroHeadline}
            <span className="hero__title-accent">{profile.heroHeadlineAccent}</span>
          </h1>
        </div>

        <div className="hero__bottom hero-reveal">
          <div>
            <p className="hero__sub">{profile.heroSubline}</p>
            <div className="hero__meta-row">
              <span className="pill pill--mint">{profile.roleLine}</span>
              <span className="pill">{profile.institution}, Pune</span>
              <span className="pill">10 Verified S&amp;AI PRs</span>
            </div>
          </div>

          <DottedCircleCta
            href="#contributions"
            label="Inspect 10 S&AI Pull Requests"
            big
          />
        </div>
      </div>
    </section>
  );
}
