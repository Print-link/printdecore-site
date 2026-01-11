import { describe, it, expect, beforeEach } from 'vitest';
import { logTelemetry, telemetryGuard } from '../src/utils/telemetry';

describe('Telemetry', () => {
  beforeEach(() => {
    // reset test environment
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.clear();
    }
    telemetryGuard.enabled = true;
  });

  it('logs events to localStorage', () => {
    logTelemetry('TestEvent', { foo: 'bar' });
    const raw = (typeof window !== 'undefined' && window.localStorage.getItem('pd_telemetry')) || '[]';
    const data = JSON.parse(raw);
    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBeGreaterThan(0);
    expect(data[0].event).toBe('TestEvent');
  });
});
