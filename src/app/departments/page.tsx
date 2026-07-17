import React from 'react';
import { Metadata } from 'next';
import { createPublicClient } from '@/lib/supabase/public';
import { DirectoryRow } from '@/components/ui/DirectoryRow';
import pageStyles from '@/app/page.module.css';

export const metadata: Metadata = {
  title: 'Government Departments | KarnatakaGovJobs',
  description: 'Browse government job opportunities across various departments in Karnataka and India.',
};

export const revalidate = 3600;

export default async function DepartmentsPage() {
  const supabase = createPublicClient();
  const { data } = await supabase
    .from('jobs')
    .select('department')
    .eq('status', 'Published');

  const counts: Record<string, number> = {};
  const originalCasing: Record<string, string> = {};

  data?.forEach(job => {
    if (job.department) {
      const normalized = job.department.trim().toLowerCase();
      if (!originalCasing[normalized]) {
        originalCasing[normalized] = job.department.trim();
      }
      counts[normalized] = (counts[normalized] || 0) + 1;
    }
  });

  const sortedItems = Object.keys(counts).sort();
  const items = sortedItems.map(normKey => {
    const originalLabel = originalCasing[normKey];
    return {
      label: originalLabel,
      count: counts[normKey],
      href: `/search?department=${encodeURIComponent(originalLabel)}`
    };
  });

  return (
    <main className={pageStyles.main}>
      <div className={pageStyles.section} style={{ marginTop: '32px' }}>
        <div className={pageStyles.sectionHead}>
          <h2>Browse by Department</h2>
        </div>
        <div className={pageStyles.ledger}>
          <div className={`${pageStyles.row} ${pageStyles.head}`}>
            <span>Department</span>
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
