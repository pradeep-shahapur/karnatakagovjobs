import React from 'react';
import Link from 'next/link';
import styles from './JobRow.module.css';
import { Database } from '@/types/database.types';

type Job = Database['public']['Tables']['jobs']['Row'];
export type PartialJob = Partial<Job> & Pick<Job, 'id' | 'title' | 'slug'>; // Require core fields

interface JobRowProps {
  job: PartialJob;
  department?: string | null;
}

export function JobRow({ job, department }: JobRowProps) {
  const quals = job.qualifications as string[] || [];
  const qualString = quals.length > 0 
    ? quals.join(' / ')
    : 'Refer Notification';

  const formattedDate = job.last_date 
    ? new Date(job.last_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    : 'N/A';

  return (
    <div className={styles.row}>
      <div className={styles.cell}><div className={styles.jobTitle}>{job.title}</div></div>
      <div className={`${styles.cell} ${styles.dept}`}>{department || 'Various'}</div>
      <div className={`${styles.cell} ${styles.qual}`}>{qualString}</div>
      <div className={`${styles.cell} ${styles.date}`}>{formattedDate}</div>
      <Link href={`/jobs/${job.slug}`} className={styles.view} aria-label={`View details for ${job.title}`}>
        <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </Link>
    </div>
  );
}
