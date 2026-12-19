'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

const measurementId = 'G-SQGHEYT2GW';
const preferenceKey = 'analytics-preference';

function readPreference() {
  try {
    const value = localStorage.getItem(preferenceKey);
    return value === 'allow' || value === 'decline' ? value : null;
  } catch {
    return null;
  }
}

function savePreference(value) {
  try {
    localStorage.setItem(preferenceKey, value);
  } catch {
    // The explicit choice still applies to this page; it cannot survive a reload.
  }
}

function removeAnalyticsCookies() {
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
}

export default function AnalyticsPreferences() {
  const pathname = usePathname();
  const [preference, setPreference] = useState(null);
  const [open, setOpen] = useState(false);
  const noticeRef = useRef(null);
  const reopenedFromFooter = useRef(false);
  const restoreFooterFocus = useRef(false);
  const lastTrackedPath = useRef(null);

  useEffect(() => {
    const stored = readPreference();
    setPreference(stored);
    setOpen(stored === null);
    if (stored !== 'allow') {
      window[`ga-disable-${measurementId}`] = true;
      removeAnalyticsCookies();
    }

    const show = () => {
      reopenedFromFooter.current = true;
      restoreFooterFocus.current = true;
      setOpen(true);
    };
    window.addEventListener('techchain:analytics-preferences', show);
    const sync = (event) => {
      if (event.key !== preferenceKey && event.key !== null) return;
      const next = readPreference();
      if (next !== 'allow') {
        window[`ga-disable-${measurementId}`] = true;
        removeAnalyticsCookies();
        if (document.querySelector('script[data-techchain-analytics]')) {
          window.location.reload();
          return;
        }
      }
      setPreference(next);
      setOpen(next === null);
    };
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('techchain:analytics-preferences', show);
      window.removeEventListener('storage', sync);
    };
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
    window.gtag('config', measurementId, {
      send_page_view: false,
      page_location: `${window.location.origin}${window.location.pathname}`,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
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
    window.gtag?.('event', 'page_view', { page_path: pathname, page_location: `${window.location.origin}${pathname}` });
  }, [pathname, preference]);

  function choose(value) {
    savePreference(value);
    setOpen(false);
    if (value === 'decline' && preference === 'allow') {
      window[`ga-disable-${measurementId}`] = true;
      removeAnalyticsCookies();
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
  return <aside className="analytics-notice" aria-label="Preferências de análise" ref={noticeRef}>
    <p>Podemos usar o Google Analytics para medir a audiência? Ele utiliza cookies se você permitir. Você pode mudar sua escolha no rodapé. <Link href="/privacy-policy">Política de Privacidade</Link></p>
    {preference && <p className="analytics-current-choice">Escolha atual: {preference === 'allow' ? 'Permitir análise' : 'Recusar análise'}.</p>}
    <div className="analytics-actions"><button type="button" aria-pressed={preference === 'decline'} onClick={() => choose('decline')}>Recusar</button><button type="button" aria-pressed={preference === 'allow'} onClick={() => choose('allow')}>Permitir análise</button></div>
  </aside>;
}
