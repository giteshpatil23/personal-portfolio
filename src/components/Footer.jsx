import { profile } from '../data/profile';
import { contact } from '../data/contact';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>
          {profile.fullName} · {profile.institution}, Pune ({profile.batch})
        </span>
        <span>
          S&amp;AI 2026 Portfolio ·{' '}
          <a href={contact.githubUrl} target="_blank" rel="noopener noreferrer">
            @{profile.githubUsername}
          </a>
        </span>
      </div>
    </footer>
  );
}
