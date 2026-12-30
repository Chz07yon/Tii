import { describe, expect, it } from 'vitest';
import { buildQrPayload, generateQrMatrix } from './qrPayload';

describe('qrPayload', () => {
  it('builds submission link and escaped Wi-Fi QR payloads', () => {
    const link = buildQrPayload({
      qrMode: 'link',
      qrUrl: 'https://example.com/submit',
      qrWifiSsid: 'Ignored',
      qrWifiPassword: '',
      qrWifiSecurity: 'WPA',
    });
    expect(link).toBe('https://example.com/submit');

    const wifi = buildQrPayload({
      qrMode: 'wifi',
      qrUrl: '',
      qrWifiSsid: 'Timi;Event',
      qrWifiPassword: 'password:2026',
      qrWifiSecurity: 'WPA',
    });
    expect(wifi).toBe('WIFI:T:WPA;S:Timi\\;Event;P:password\\:2026;;');

    const openWifi = buildQrPayload({
      qrMode: 'wifi',
      qrUrl: '',
      qrWifiSsid: 'OpenGuest',
      qrWifiPassword: '',
      qrWifiSecurity: 'nopass',
    });
    expect(openWifi).toBe('WIFI:T:nopass;S:OpenGuest;;');
  });

  it('returns empty string for link mode with empty URL', () => {
    const empty = buildQrPayload({
      qrMode: 'link',
      qrUrl: '',
      qrWifiSsid: '',
      qrWifiPassword: '',
      qrWifiSecurity: 'WPA',
    });
    expect(empty).toBe('');
  });

  it('returns empty string for wifi mode with empty SSID', () => {
    const empty = buildQrPayload({
      qrMode: 'wifi',
      qrUrl: '',
      qrWifiSsid: '',
      qrWifiPassword: 'password',
      qrWifiSecurity: 'WPA',
    });
    expect(empty).toBe('');
  });

  it('generates a valid offline QR matrix', () => {
    const matrix = generateQrMatrix('https://example.com');
    expect(matrix.size).toBeGreaterThanOrEqual(21);
    expect(matrix.darkCells.length).toBeGreaterThan(50);
  });
});


