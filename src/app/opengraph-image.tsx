import { ImageResponse } from 'next/og';

export const alt = 'KarnatakaGovJobs | Official Government Job Portal';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#f8fafc',
          backgroundImage: 'radial-gradient(circle at 25px 25px, #e2e8f0 2%, transparent 0%), radial-gradient(circle at 75px 75px, #e2e8f0 2%, transparent 0%)',
          backgroundSize: '100px 100px',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'white',
            padding: '60px 100px',
            borderRadius: '24px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.05)',
            border: '1px solid #e2e8f0',
          }}
        >
          <h1
            style={{
              fontSize: '84px',
              fontWeight: 800,
              color: '#0f172a',
              margin: 0,
              letterSpacing: '-0.02em',
            }}
          >
            Karnataka<span style={{ color: '#900020' }}>Gov</span>Jobs
          </h1>
          <p
            style={{
              fontSize: '36px',
              color: '#475569',
              marginTop: '24px',
              fontWeight: 500,
            }}
          >
            Verified Government Job Notifications
          </p>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
