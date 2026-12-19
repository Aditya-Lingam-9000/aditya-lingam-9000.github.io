import { useCallback, useEffect, useState } from 'react';
import { PULSE_ENDPOINT } from '../components/usePulse';
import './Pulse.css';

function timeAgo(ts, now) {
  const diff = Math.max(0, Math.floor((now - ts) / 1000));
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export default function Pulse() {
  const [pin, setPin] = useState('');
  const [unlockedPin, setUnlockedPin] = useState('');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchStats = useCallback(async (activePin) => {
    if (!PULSE_ENDPOINT) {
      setError('Telemetry endpoint not configured yet.');
      return false;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${PULSE_ENDPOINT}/stats`, {
        headers: { Authorization: `Bearer ${activePin}` },
      });
      if (res.status === 401) {
        setError('Incorrect 6-digit PIN.');
        setUnlockedPin('');
        setData(null);
        return false;
      }
      if (!res.ok) throw new Error('Request failed');
      const json = await res.json();
      setData(json);
      setUnlockedPin(activePin);
      return true;
    } catch (e) {
      setError('Unable to reach telemetry endpoint.');
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!unlockedPin) return undefined;
    const id = window.setInterval(() => {
      fetchStats(unlockedPin);
    }, 10000);
    return () => window.clearInterval(id);
  }, [unlockedPin, fetchStats]);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pin)) {
      setError('Enter a 6-digit PIN.');
      return;
    }
    await fetchStats(pin);
  };

  if (!unlockedPin || !data) {
    return (
      <section className="pulse-gate">
        <div className="container">
          <div className="card pulse-gate__card">
            <span className="eyebrow eyebrow--accent">Restricted</span>
            <h1 className="pulse-gate__title">Access Verification</h1>
            <p className="pulse-gate__desc">Enter the 6-digit PIN to continue.</p>
            <form className="pulse-gate__form" onSubmit={onSubmit}>
              <input
                type="password"
                inputMode="numeric"
                pattern="\d{6}"
                maxLength={6}
                autoComplete="one-time-code"
                className="pulse-gate__input tabular"
                placeholder="••••••"
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
                aria-label="6-digit PIN"
                autoFocus
              />
              <button type="submit" className="btn btn--primary" disabled={loading}>
                {loading ? 'Checking…' : 'Unlock'}
              </button>
            </form>
            {error && (
              <p className="pulse-gate__error" role="alert">
                {error}
              </p>
            )}
          </div>
        </div>
      </section>
    );
  }

  const pageEntries = Object.entries(data.pages || {}).sort((a, b) => b[1] - a[1]);

  return (
    <section className="pulse-view">
      <div className="container">
        <div className="pulse-head">
          <div>
            <span className="eyebrow eyebrow--accent">Live · Auto-refreshes every 10s</span>
            <h1 className="pulse-head__title">Visitor Activity</h1>
          </div>
          <div className="btn-row">
            <button type="button" className="btn btn--outline btn--sm" onClick={() => fetchStats(unlockedPin)} disabled={loading}>
              Refresh
            </button>
            <button
              type="button"
              className="btn btn--outline btn--sm"
              onClick={() => {
                setUnlockedPin('');
                setData(null);
                setPin('');
              }}
            >
              Lock
            </button>
          </div>
        </div>

        <ul className="pulse-kpis">
          <li className="card pulse-kpi">
            <span className="pulse-kpi__val tabular">{data.activeNow}</span>
            <span className="eyebrow">Active now (5m)</span>
          </li>
          <li className="card pulse-kpi">
            <span className="pulse-kpi__val tabular">{data.totalSessions}</span>
            <span className="eyebrow">Recorded sessions</span>
          </li>
          <li className="card pulse-kpi">
            <span className="pulse-kpi__val tabular">{data.totalViews}</span>
            <span className="eyebrow">Total page views</span>
          </li>
          <li className="card pulse-kpi">
            <span className="pulse-kpi__val tabular">{data.todayViews}</span>
            <span className="eyebrow">Views today</span>
          </li>
        </ul>

        {pageEntries.length > 0 && (
          <div className="pulse-block">
            <h2 className="pulse-block__title">Views by Page</h2>
            <ul className="chip-list">
              {pageEntries.map(([path, count]) => (
                <li key={path} className="chip tabular">
                  <strong>{path}</strong> · {count}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="pulse-block">
          <h2 className="pulse-block__title">Recent Anonymous Sessions</h2>
          {data.sessions?.length ? (
            <ul className="pulse-sessions">
              {data.sessions.map((s) => (
                <li key={s.id} className="card pulse-session">
                  <div className="pulse-session__top">
                    <span className="eyebrow eyebrow--accent tabular">#{s.id}</span>
                    <span className="chip">{s.device}</span>
                    {s.referrer && <span className="meta">from {s.referrer}</span>}
                    <span className="meta tabular pulse-session__time">
                      {timeAgo(s.lastSeen, data.serverTime || Date.now())}
                    </span>
                  </div>
                  <div className="pulse-session__trail">
                    {(s.pages || []).map((p, idx) => (
                      <span key={`${p.path}-${p.at}-${idx}`} className="pulse-step">
                        {idx > 0 && <span className="pulse-step__arrow">→</span>}
                        <span className="chip tabular">{p.path}</span>
                      </span>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="meta">No visitor sessions recorded yet.</p>
          )}
        </div>
      </div>
    </section>
  );
}
