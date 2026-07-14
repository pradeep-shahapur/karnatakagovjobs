import React from 'react';
import { createClient } from '@/lib/supabase/server';
import { Metadata } from 'next';
import { JobRow } from '@/components/ui/JobRow';
import { EmptyState } from '@/components/ui/EmptyState';
import { Search as SearchIcon } from 'lucide-react';
import homeStyles from '../page.module.css';

const title = 'Search Jobs | KarnatakaGovJobs';
const description = 'Search for Karnataka Government Jobs, Central Government Jobs, and Private Jobs.';
const url = '/search';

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

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  const query = resolvedSearchParams.q || '';
  const supabase = await createClient();

  let jobs = [];

  if (query) {
    const { data } = await supabase
      .from('jobs')
      .select('id, title, department, sector, job_type, salary, locations, last_date, slug, qualifications, status, published_at')
      .eq('status', 'Published')
      .or(`title.ilike.%${query}%,department.ilike.%${query}%`)
      .order('published_at', { ascending: false });
    
    jobs = data || [];
  } else {
    const { data } = await supabase
      .from('jobs')
      .select('id, title, department, sector, job_type, salary, locations, last_date, slug, qualifications, status, published_at')
      .eq('status', 'Published')
      .order('published_at', { ascending: false })
      .limit(50);
      
    jobs = data || [];
  }

  return (
    <div className="container" style={{ padding: 'var(--spacing-16) var(--spacing-4)', minHeight: '60vh' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: 'var(--spacing-8)' }}>Search Jobs</h1>
      
      <form className={homeStyles.searchContainer} style={{ marginBottom: 'var(--spacing-12)' }} action="/search">
        <SearchIcon className={homeStyles.searchIcon} size={24} aria-hidden="true" />
        <input 
          type="text" 
          name="q"
          defaultValue={query}
          className={homeStyles.searchInput} 
          placeholder="Search by job title, qualification, district..." 
          aria-label="Search query"
        />
        <button type="submit" className={homeStyles.searchButton} aria-label="Submit search">Search</button>
      </form>

      {query && <p style={{ marginBottom: 'var(--spacing-6)' }}>Showing results for: <strong>{query}</strong></p>}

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
          title="No Jobs Found" 
          description="We couldn't find any jobs matching your search criteria. Try using different keywords."
        />
      )}
    </div>
  );
}
