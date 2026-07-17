import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import styles from './page.module.css';
import { createPublicClient } from '@/lib/supabase/public';
import { JobRow } from '@/components/ui/JobRow';
import { BrowseJobs } from '@/components/ui/BrowseJobs';
import { SearchForm } from '@/components/ui/SearchForm';
import { TelegramCTA } from '@/components/ui/TelegramCTA';

export const metadata: Metadata = {
  title: 'KarnatakaGovJobs | Official Government Job Portal',
  description: 'Trusted platform for Karnataka Government Jobs, Central Government Jobs, and Private Jobs. Find the latest verified recruitment notifications.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'KarnatakaGovJobs | Official Government Job Portal',
    description: 'Trusted platform for Karnataka Government Jobs, Central Government Jobs, and Private Jobs.',
    url: '/',
    type: 'website',
  },
};

export const revalidate = 60;

export default async function Home() {
  const supabase = createPublicClient();

  const { data: allJobsData } = await supabase
    .from('jobs')
    .select('id, title, department, sector, job_type, salary, locations, last_date, slug, qualifications, status, published_at')
    .eq('status', 'Published')
    .order('published_at', { ascending: false })
    .limit(100);

  const allJobs = allJobsData || [];

  const karnatakaJobs = allJobs.filter(job => job.sector === 'Karnataka').slice(0, 10);
  const centralJobs = allJobs.filter(job => job.sector === 'Central').slice(0, 10);
  const privateJobs = allJobs.filter(job => job.sector === 'Private').slice(0, 10);

  const renderJobTable = (jobs: any[], emptyTitle: string) => {
    if (jobs.length === 0) {
      return <div className={styles.emptyState}>{emptyTitle}</div>;
    }
    return (
      <div className={styles.ledger}>
        <div className={`${styles.row} ${styles.head}`}>
          <span>Job Title</span>
          <span>Last Date</span>
          <span>Action</span>
        </div>
        {jobs.map((job) => (
          <JobRow key={job.id} job={job} />
        ))}
      </div>
    );
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "KarnatakaGovJobs",
            "url": "https://karnatakagovjobs.com",
            "logo": "https://karnatakagovjobs.com/icon.png",
            "sameAs": [
              "https://t.me/karnatakagovjobs"
            ]
          })
        }}
      />
      <section className={styles.hero}>
        <div className={styles.namaskara}>ಜೈ ಭುವನೇಶ್ವರಿ!</div>
        <h1>
          <span className={styles.animatedWordContainer}>
            <span className={styles.word1}>Search</span>
            <span className={styles.word2}>Select</span>
            <span className={styles.word3}>Apply</span>
          </span>{' '}
          at <span>KarnatakaGovJobs</span>
        </h1>
        <p>Helping every aspirant in Karnataka find the right opportunity with confidence.</p>
        <SearchForm 
          className={styles.searchBar} 
          showIcon={false}
          inputStyle={{
            flex: '1',
            border: 'none',
            outline: 'none',
            fontSize: '15px',
            fontFamily: 'var(--font-sans)',
            color: 'var(--ink)',
            background: 'transparent'
          }}
        />
      </section>

      <main className={styles.main}>
        <div className={styles.section}>
          <div className={styles.sectionHead}>
            <h2>Latest Karnataka Govt Jobs</h2>
            <Link href="/karnataka-government-jobs">View all &rarr;</Link>
          </div>
          {renderJobTable(karnatakaJobs, "No active Karnataka Government Jobs available.")}
        </div>

        <div className={styles.section}>
          <div className={styles.sectionHead}>
            <h2>Latest Central Govt Jobs</h2>
            <Link href="/central-government-jobs">View all &rarr;</Link>
          </div>
          {renderJobTable(centralJobs, "No active Central Government Jobs available.")}
        </div>

        <div className={styles.section}>
          <div className={styles.sectionHead}>
            <h2>Latest Private Jobs</h2>
            <Link href="/private-jobs">View all &rarr;</Link>
          </div>
          {renderJobTable(privateJobs, "No active Private Jobs available.")}
        </div>

        <BrowseJobs />
        <TelegramCTA />
      </main>
    </>
  );
}
