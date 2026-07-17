import React from 'react';
import { Metadata } from 'next';
import { createPublicClient } from '@/lib/supabase/public';
import { DirectoryRow } from '@/components/ui/DirectoryRow';
import pageStyles from '@/app/page.module.css';

export const metadata: Metadata = {
  title: 'Job Districts | KarnatakaGovJobs',
  description: 'Browse government and private job opportunities across various districts in Karnataka.',
};

export const revalidate = 3600;

export default async function DistrictsPage() {
  const supabase = createPublicClient();
  const { data } = await supabase
    .from('jobs')
    .select('locations')
    .eq('status', 'Published');

  const counts: Record<string, number> = {};
  const originalCasing: Record<string, string> = {};

  data?.forEach(job => {
    if (Array.isArray(job.locations)) {
      job.locations.forEach((loc: any) => {
        if (typeof loc === 'string') {
          const normalized = loc.trim().toLowerCase();
          if (!originalCasing[normalized]) {
            originalCasing[normalized] = loc.trim();
          }
          counts[normalized] = (counts[normalized] || 0) + 1;
        }
      });
    }
  });

  const sortedItems = Object.keys(counts).sort();
  const items = sortedItems.map(normKey => {
    const originalLabel = originalCasing[normKey];
    return {
      label: originalLabel,
      count: counts[normKey],
      href: `/search?district=${encodeURIComponent(originalLabel)}`
    };
  });

  return (
    <main className={pageStyles.main}>
      <div className={pageStyles.section} style={{ marginTop: '32px' }}>
        <div className={pageStyles.sectionHead}>
          <h2>Browse by District</h2>
        </div>
        <div className={pageStyles.ledger}>
          <div className={`${pageStyles.row} ${pageStyles.head}`}>
            <span>District</span>
            <span>Total Jobs</span>
            <span>Action</span>
          </div>
          {items.map((item, idx) => (
            <DirectoryRow key={idx} label={item.label} count={item.count} href={item.href} />
          ))}
        </div>
      </div>
    </main>
  );
}
