import { Gauge } from 'lucide-react';

export function TrustStrip() {
  return (
    <aside className="tools" aria-label="SEO tools">
      <div className="wrap tool-row">
        <span className="label">Tools I use</span>
        <span className="google-tool">
          <svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor">
            <path d="M30 13H16v6h8a9 9 0 1 1-2-9l5-5A15 15 0 1 0 30 13"/>
          </svg>
          Search Console
        </span>
        <span className="ahrefs">ahrefs</span>
        <span className="semrush">
          <svg viewBox="0 0 46 28" aria-hidden="true" fill="currentColor">
            <path fillRule="evenodd" d="M32 1a13 13 0 1 1 0 26C18 27 11 20 6 15h16L1 10h22L10 5h16q3-4 6-4Zm0 7a6 6 0 1 0 .1 12A6 6 0 0 0 32 8Z"/>
          </svg>Semrush
        </span>
        <span className="google-tool">
          <svg viewBox="0 0 30 32" aria-hidden="true" fill="currentColor">
            <rect x="20" y="1" width="8" height="30" rx="4"/><rect x="10" y="12" width="8" height="19" rx="4"/><circle cx="4" cy="27" r="4"/>
          </svg>
          Google Analytics
        </span>
        <span className="speed"><Gauge strokeWidth={2.5} />PageSpeed Insights</span>
      </div>
    </aside>
  );
}
