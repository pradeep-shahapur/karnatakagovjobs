import { ImageResponse } from 'next/og';
import { createPublicClient } from '@/lib/supabase/public';

export const alt = 'Job Details | KarnatakaGovJobs';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = createPublicClient();

  const { data: job } = await supabase
    .from('jobs')
    .select('title, department, salary, posts')
    .eq('slug', slug)
    .single();

  if (!job) {
    return new ImageResponse(
      (
        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8fafc' }}>
          <h1 style={{ fontSize: '64px', color: '#0f172a' }}>Job Not Found</h1>
        </div>
      ),
      { ...size }
    );
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#f8fafc',
          backgroundImage: 'radial-gradient(circle at 25px 25px, #e2e8f0 2%, transparent 0%), radial-gradient(circle at 75px 75px, #e2e8f0 2%, transparent 0%)',
          backgroundSize: '100px 100px',
          padding: '80px',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: 'white',
            width: '100%',
            height: '100%',
            borderRadius: '24px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.05)',
            border: '1px solid #e2e8f0',
            padding: '60px',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <span style={{ fontSize: '32px', color: '#900020', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {job.department}
            </span>
            <h1 style={{ fontSize: '72px', fontWeight: 800, color: '#0f172a', margin: 0, lineHeight: 1.1, letterSpacing: '-0.02em' }}>
              {job.title}
            </h1>
          </div>
          
          <div style={{ display: 'flex', gap: '40px', marginTop: 'auto' }}>
            {job.posts && (
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '24px', color: '#64748b', fontWeight: 500 }}>Vacancies</span>
                <span style={{ fontSize: '40px', color: '#0f172a', fontWeight: 700 }}>{job.posts}</span>
              </div>
            )}
            {job.salary && (
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '24px', color: '#64748b', fontWeight: 500 }}>Salary</span>
                <span style={{ fontSize: '40px', color: '#0f172a', fontWeight: 700 }}>{job.salary}</span>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', width: '100%', borderTop: '2px solid #e2e8f0', paddingTop: '40px', marginTop: '40px', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '32px', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em' }}>
              Karnataka<span style={{ color: '#900020' }}>Gov</span>Jobs
            </span>
            <span style={{ fontSize: '28px', color: '#475569', fontWeight: 500 }}>Apply Online →</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
