import { useEffect, useState } from 'react';

export function useNetworkPing(intervalMs = 15000) {
  const [telemetry, setTelemetry] = useState({
    label: 'LINK',
    value: 'MEASURING...',
    status: 'checking',
  });

  useEffect(() => {
    let active = true;

    const measurePing = async () => {
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        if (active) {
          setTelemetry({
            label: 'LINK',
            value: 'OFFLINE (NO CARRIER)',
            status: 'offline',
          });
        }
        return;
      }

      const start = performance.now();
      try {
        await fetch(`/images/placeholder.svg?ping=${Date.now()}`, {
          method: 'HEAD',
          cache: 'no-store',
        });

        const rtt = Math.max(1, Math.round(performance.now() - start));
        const conn =
          navigator.connection ||
          navigator.mozConnection ||
          navigator.webkitConnection;
        const netType = conn?.effectiveType
          ? conn.effectiveType.toUpperCase()
          : '';

        let quality = 'OPTIMAL';
        let status = 'optimal';
        if (rtt > 300) {
          quality = 'FAIR';
          status = 'fair';
        } else if (rtt > 120) {
          quality = 'GOOD';
          status = 'good';
        }

        const formatted = netType
          ? `${rtt} ms · ${netType} (${quality})`
          : `${rtt} ms (${quality})`;

        if (active) {
          setTelemetry({
            label: 'LINK',
            value: formatted,
            status,
          });
        }
      } catch {
        if (active) {
          setTelemetry({
            label: 'LINK',
            value: 'UNREACHABLE',
            status: 'offline',
          });
        }
      }
    };

    measurePing();
    const timer = setInterval(measurePing, intervalMs);

    window.addEventListener('online', measurePing);
    window.addEventListener('offline', measurePing);

    const conn =
      navigator.connection ||
      navigator.mozConnection ||
      navigator.webkitConnection;
    if (conn?.addEventListener) {
      conn.addEventListener('change', measurePing);
    }

    return () => {
      active = false;
      clearInterval(timer);
      window.removeEventListener('online', measurePing);
      window.removeEventListener('offline', measurePing);
      if (conn?.removeEventListener) {
        conn.removeEventListener('change', measurePing);
      }
    };
  }, [intervalMs]);

  return telemetry;
}