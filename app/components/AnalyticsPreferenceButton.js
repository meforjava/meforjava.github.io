'use client';

export default function AnalyticsPreferenceButton() {
  return <button className="footer-preferences" type="button" onClick={() => window.dispatchEvent(new Event('techchain:analytics-preferences'))}>Analytics preferences</button>;
}
