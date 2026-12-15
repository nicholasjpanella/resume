import { ImageResponse } from 'next/og';
import { PROFILE } from '@/lib/resume/data';
import { SITE_URL } from '@/lib/site-url';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = `${PROFILE.name}, ${PROFILE.title}`;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: '100%',
          height: '100%',
          padding: '64px',
          background: 'linear-gradient(135deg, #020617 0%, #0f172a 50%, #042f2e 100%)',
          color: '#f1f5f9',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            fontSize: '22px',
            color: '#22d3ee',
            fontFamily: 'monospace',
          }}
        >
          <span>{new URL(SITE_URL).host}</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ fontSize: '72px', fontWeight: 700, lineHeight: 1.05, letterSpacing: '-0.03em' }}>
            {PROFILE.name}
          </div>
          <div style={{ fontSize: '36px', color: '#94a3b8' }}>{PROFILE.title}</div>
        </div>
      </div>
    ),
    size,
  );
}
