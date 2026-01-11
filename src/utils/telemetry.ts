type TelemetryEvent = {
  event: string;
  properties?: Record<string, any>;
  timestamp: string;
};

/**
 * Lightweight telemetry emitter.
 * This is intentionally minimal to avoid coupling to a specific backend.
 * It stores events in-memory for development, and can be swapped out for
 * a real analytics provider by implementing a `send` integration.
 */
export class Telemetry {
  private static instance: Telemetry;
  private constructor() {}
  static getInstance(): Telemetry {
    if (!Telemetry.instance) Telemetry.instance = new Telemetry();
    return Telemetry.instance;
  }

  // Simple in-memory log; replace with network sending in production
  logEvent(event: TelemetryEvent) {
    // For environments where console is available, log to console
    try {
      // @ts-ignore
      if (typeof window !== 'undefined' && window?.localStorage) {
        const existing = JSON.parse(localStorage.getItem('pd_telemetry') || '[]');
        existing.push({ ...event, timestamp: event.timestamp ?? new Date().toISOString() });
        localStorage.setItem('pd_telemetry', JSON.stringify(existing));
      }
      // Also emit to console for debugging
      console.info('[Telemetry]', event.timestamp, event.event, event.properties || {});
    } catch {
      // swallow in non-browser environments
    }
  }
}

export const telemetryGuard = {
  enabled: true,
};

export const logTelemetry = (event: string, properties?: Record<string, any>) => {
  if (!telemetryGuard.enabled) return;
  const t = Telemetry.getInstance();
  const payload = { event, properties, timestamp: new Date().toISOString() };
  t.logEvent(payload as any);
  // Optional remote delivery for production analytics
  try {
    const endpoint = (typeof window !== 'undefined' && (window as any).PD_ANALYTICS_ENDPOINT) || null;
    if (endpoint) {
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        keepalive: true
      }).catch(() => {
        // Silently catch remote telemetry failures
      });
    }
  } catch {
    // ignore remote telemetry issues
  }
};
