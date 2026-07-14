import React from 'react';
import { createClient } from '@/lib/supabase/server';
import { Metadata } from 'next';
import { JobRow } from '@/components/ui/JobRow';
import { EmptyState } from '@/components/ui/EmptyState';
import homeStyles from '../page.module.css';

export const revalidate = 60;

const title = 'Latest Karnataka Government Jobs | KarnatakaGovJobs';
const description = 'Browse the latest verified Karnataka Government Jobs. Apply online for KPSC, KSP, and other state government recruitment notifications.';
const url = '/karnataka-government-jobs';

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: url,
  },
  openGraph: {
    title,
    description,
    url,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
};

export default async function KarnatakaGovJobsPage() {
  const supabase = await createClient();

  const { data: jobs } = await supabase
    .from('jobs')
    .select('id, title, department, sector, job_type, salary, locations, last_date, slug, qualifications, status, published_at')
    .eq('status', 'Published')
    .eq('sector', 'Karnataka')
    .order('published_at', { ascending: false });

  return (
    <div className="container" style={{ padding: 'var(--spacing-16) var(--spacing-4)', minHeight: '60vh' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "CollectionPage",
                "name": title,
                "description": description,
                "url": `https://karnatakagovjobs.com${url}`
              },
              {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://karnatakagovjobs.com"
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "Karnataka Government Jobs",
                    "item": `https://karnatakagovjobs.com${url}`
                  }
                ]
              }
            ]
          })
        }}
      />
      <h1 style={{ fontSize: '2rem', marginBottom: 'var(--spacing-8)' }}>Karnataka Government Jobs</h1>
      
      {jobs && jobs.length > 0 ? (
        <>
          <div className={homeStyles.ledger}>
            <div className={`${homeStyles.row} ${homeStyles.head}`}>
              <span>Job Title</span>
              <span>Department</span>
              <span>Qualification</span>
              <span>Last Date</span>
              <span>View</span>
            </div>
            {jobs.map((job) => (
              <JobRow 
                key={job.id}
                job={job as any} 
                department={job.department} 
              />
            ))}
          </div>
        </>
      ) : (
        <EmptyState 
          title="No Karnataka Government Jobs Available" 
          description="We currently don't have any active notifications in this category. Please check back later."
        />
      )}
    </div>
  );
}
