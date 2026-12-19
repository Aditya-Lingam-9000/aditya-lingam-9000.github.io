import { useEffect } from 'react';

export const PULSE_ENDPOINT = (import.meta.env.VITE_PULSE_ENDPOINT || '').replace(/\/+$/, '');
export const PULSE_ROUTE = '/pulse-7x9k';

function getSessionId() {
  try {
    let sid = sessionStorage.getItem('p_sid');
    if (!sid) {
      sid = Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);
      sessionStorage.setItem('p_sid', sid);
    }
    return sid;
  } catch (e) {
    return 'anon';
  }
}

// Silently records anonymous route views when PULSE_ENDPOINT is configured.
export default function usePulse(pathname) {
  useEffect(() => {
    if (!PULSE_ENDPOINT || pathname === PULSE_ROUTE) return;

    const payload = JSON.stringify({
      sessionId: getSessionId(),
      path: pathname || '/',
      device: /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ? 'Mobile' : 'Desktop',
      referrer: document.referrer ? new URL(document.referrer).hostname : '',
    });

    const url = `${PULSE_ENDPOINT}/track`;
    if (navigator.sendBeacon) {
      const blob = new Blob([payload], { type: 'application/json' });
      navigator.sendBeacon(url, blob);
    } else {
      fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    }
  }, [pathname]);
}
