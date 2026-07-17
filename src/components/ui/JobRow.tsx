import React from 'react';
import Link from 'next/link';
import styles from './JobRow.module.css';
import { Database } from '@/types/database.types';

type Job = Database['public']['Tables']['jobs']['Row'];
export type PartialJob = Partial<Job> & Pick<Job, 'id' | 'title' | 'slug'>; // Require core fields

interface JobRowProps {
  job: PartialJob;
}

export function JobRow({ job }: JobRowProps) {
  const formattedDate = job.last_date 
    ? new Date(job.last_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    : 'N/A';

  return (
    <div className={styles.row}>
      <div className={styles.cell}><h3 className={styles.jobTitle}>{job.title}</h3></div>
      <div className={`${styles.cell} ${styles.date}`}>{formattedDate}</div>
      <div className={`${styles.cell} ${styles.actionCell}`}>
        <Link href={`/jobs/${job.slug || job.id}`} className={styles.applyBtn} aria-label={`Apply for ${job.title}`}>
          Apply
        </Link>
      </div>
    </div>
  );
}
