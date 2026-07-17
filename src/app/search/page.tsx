import React from 'react';
import { createPublicClient } from '@/lib/supabase/public';
import { Metadata } from 'next';
import { JobRow } from '@/components/ui/JobRow';
import { EmptyState } from '@/components/ui/EmptyState';
import { SearchForm } from '@/components/ui/SearchForm';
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
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const resolvedSearchParams = await searchParams;
  const query = resolvedSearchParams.q || '';
  const department = resolvedSearchParams.department || '';
  const district = resolvedSearchParams.district || '';
  const qualification = resolvedSearchParams.qualification || '';
  const type = resolvedSearchParams.type || '';
  const category = resolvedSearchParams.category || '';
  
  const supabase = createPublicClient();

  let queryBuilder = supabase
    .from('jobs')
    .select('id, title, department, sector, job_type, salary, locations, last_date, slug, qualifications, status, published_at')
    .eq('status', 'Published');

  if (query) {
    // Escape double quotes in the user query to prevent injection/syntax errors
    const safeQuery = query.replace(/"/g, '');
    queryBuilder = queryBuilder.or(`title.ilike."%${safeQuery}%",department.ilike."%${safeQuery}%"`);
  }
  if (department) {
    queryBuilder = queryBuilder.eq('department', department);
  }
  if (type) {
    queryBuilder = queryBuilder.eq('job_type', type);
  }
  if (district) {
    queryBuilder = queryBuilder.contains('locations', JSON.stringify([district]));
  }
  if (qualification) {
    queryBuilder = queryBuilder.contains('qualifications', JSON.stringify([qualification]));
  }
  if (category) {
    queryBuilder = queryBuilder.contains('categories', JSON.stringify([category]));
  }

  queryBuilder = queryBuilder.order('published_at', { ascending: false });

  // Only limit if there is no search criteria to ensure we don't truncate valid results
  if (!query && !department && !district && !qualification && !type && !category) {
    queryBuilder = queryBuilder.limit(50);
  }

  const { data } = await queryBuilder;
  const jobs = data || [];

  return (
    <div className="container" style={{ padding: 'var(--spacing-16) var(--spacing-4)', minHeight: '60vh' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: 'var(--spacing-8)' }}>Search Jobs</h1>
      
      <SearchForm 
        initialQuery={query}
        style={{ 
          display: 'flex',
          alignItems: 'center',
          width: '100%',
          maxWidth: '700px',
          backgroundColor: 'var(--paper)',
          border: '1px solid var(--rule)',
          borderRadius: 'var(--radius-xl)',
          padding: 'var(--spacing-1) var(--spacing-1) var(--spacing-1) var(--spacing-4)',
          boxShadow: 'var(--shadow-md, 0 4px 12px rgba(0,0,0,0.05))',
          marginBottom: 'var(--spacing-12)'
        }}
        inputStyle={{
          flex: '1',
          border: 'none',
          outline: 'none',
          fontSize: '1.05rem',
          padding: 'var(--spacing-3) var(--spacing-3)',
          color: 'var(--ink)',
          backgroundColor: 'transparent',
          minWidth: '0'
        }}
        buttonStyle={{
          backgroundColor: 'var(--maroon)',
          color: 'var(--paper)',
          border: 'none',
          borderRadius: 'calc(var(--radius-xl) - 4px)',
          padding: 'var(--spacing-3) var(--spacing-6)',
          fontSize: '1rem',
          fontWeight: '600',
          cursor: 'pointer',
          boxShadow: 'var(--shadow-sm)'
        }}
      />

      {query && <p style={{ marginBottom: 'var(--spacing-6)' }}>Showing results for: <strong>{query}</strong></p>}
      {department && <p style={{ marginBottom: 'var(--spacing-6)' }}>Showing results for Department: <strong>{department}</strong></p>}
      {district && <p style={{ marginBottom: 'var(--spacing-6)' }}>Showing results for District: <strong>{district}</strong></p>}
      {qualification && <p style={{ marginBottom: 'var(--spacing-6)' }}>Showing results for Qualification: <strong>{qualification}</strong></p>}
      {type && <p style={{ marginBottom: 'var(--spacing-6)' }}>Showing results for Job Type: <strong>{type}</strong></p>}
      {category && <p style={{ marginBottom: 'var(--spacing-6)' }}>Showing results for Category: <strong>{category}</strong></p>}

      {jobs && jobs.length > 0 ? (
        <>
          <div className={homeStyles.ledger}>
            <div className={`${homeStyles.row} ${homeStyles.head}`}>
              <span>Job Title</span>
              <span>Last Date</span>
              <span>Action</span>
            </div>
            {jobs.map((job) => (
              <JobRow key={job.id} job={job} />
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
