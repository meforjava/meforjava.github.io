'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

const measurementId = 'G-ZX7XSEP3NY';
const preferenceKey = 'analytics-preference';

export default function AnalyticsPreferences() {
  const [preference, setPreference] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(preferenceKey);
    setPreference(stored);
    setOpen(stored !== 'allow' && stored !== 'decline');

    const show = () => setOpen(true);
    window.addEventListener('techchain:analytics-preferences', show);
    return () => window.removeEventListener('techchain:analytics-preferences', show);
  }, []);

  useEffect(() => {
    if (preference !== 'allow') return;
    window[`ga-disable-${measurementId}`] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', measurementId, { page_path: window.location.pathname });
    if (!document.querySelector('script[data-techchain-analytics]')) {
      const script = document.createElement('script');
      script.async = true;
      script.dataset.techchainAnalytics = 'true';
      script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
      document.head.appendChild(script);
    }
  }, [preference]);

  function choose(value) {
    localStorage.setItem(preferenceKey, value);
    setOpen(false);
    if (value === 'decline' && preference === 'allow') {
      window[`ga-disable-${measurementId}`] = true;
      document.cookie.split(';').forEach((cookie) => {
        const name = cookie.split('=')[0].trim();
        if (name === '_ga' || name.startsWith('_ga_')) {
          const hostname = window.location.hostname;
          const registrableHost = hostname.replace(/^www\./, '');
          for (const domain of ['', `; domain=${hostname}`, `; domain=.${registrableHost}`]) {
            document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
          }
        }
      });
      window.location.reload();
      return;
    }
    setPreference(value);
  }

  if (!open) return null;
  return <aside className="analytics-notice" aria-label="Analytics preferences">
    <p>May we use Google Analytics to measure readership? It uses cookies if you allow it. You can change this choice in the footer. <Link href="/privacy-policy">Privacy Policy</Link></p>
    <div className="analytics-actions"><button type="button" onClick={() => choose('decline')}>Decline</button><button type="button" onClick={() => choose('allow')}>Allow analytics</button></div>
  </aside>;
}
