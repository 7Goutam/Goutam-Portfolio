import { PROFILE } from '../data/portfolio.js';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <span>
          &copy; {PROFILE.year} {PROFILE.fullName}
        </span>
        <span>Built with React.js, Vite &amp; custom design tokens</span>
      </div>
    </footer>
  );
}
