'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

const measurementId = 'G-ZX7XSEP3NY';
const preferenceKey = 'analytics-preference';

export default function AnalyticsPreferences() {
  const pathname = usePathname();
  const [preference, setPreference] = useState(null);
  const [open, setOpen] = useState(false);
  const noticeRef = useRef(null);
  const reopenedFromFooter = useRef(false);
  const restoreFooterFocus = useRef(false);
  const lastTrackedPath = useRef(null);

  useEffect(() => {
    const stored = localStorage.getItem(preferenceKey);
    setPreference(stored);
    setOpen(stored !== 'allow' && stored !== 'decline');

    const show = () => {
      reopenedFromFooter.current = true;
      restoreFooterFocus.current = true;
      setOpen(true);
    };
    window.addEventListener('techchain:analytics-preferences', show);
    return () => window.removeEventListener('techchain:analytics-preferences', show);
  }, []);

  useEffect(() => {
    if (open && reopenedFromFooter.current) {
      noticeRef.current?.querySelector('button')?.focus();
      reopenedFromFooter.current = false;
    }
  }, [open]);

  useEffect(() => {
    if (preference !== 'allow') return;
    window[`ga-disable-${measurementId}`] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    lastTrackedPath.current = window.location.pathname;
    window.gtag('config', measurementId, { page_path: lastTrackedPath.current });
    if (!document.querySelector('script[data-techchain-analytics]')) {
      const script = document.createElement('script');
      script.async = true;
      script.dataset.techchainAnalytics = 'true';
      script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
      document.head.appendChild(script);
    }
  }, [preference]);

  useEffect(() => {
    if (preference !== 'allow' || !pathname || pathname === lastTrackedPath.current) return;
    lastTrackedPath.current = pathname;
    window.gtag?.('event', 'page_view', { page_path: pathname, page_location: window.location.href });
  }, [pathname, preference]);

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
    if (restoreFooterFocus.current) {
      document.querySelector('.footer-preferences')?.focus();
      restoreFooterFocus.current = false;
    }
  }

  if (!open) return null;
  return <aside className="analytics-notice" aria-label="Analytics preferences" ref={noticeRef}>
    <p>May we use Google Analytics to measure readership? It uses cookies if you allow it. You can change this choice in the footer. <Link href="/privacy-policy">Privacy Policy</Link></p>
    {preference && <p className="analytics-current-choice">Current choice: {preference === 'allow' ? 'Allow analytics' : 'Decline analytics'}.</p>}
    <div className="analytics-actions"><button type="button" aria-pressed={preference === 'decline'} onClick={() => choose('decline')}>Decline</button><button type="button" aria-pressed={preference === 'allow'} onClick={() => choose('allow')}>Allow analytics</button></div>
  </aside>;
}
