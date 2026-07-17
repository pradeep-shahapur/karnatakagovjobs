import React from 'react';
import Link from 'next/link';
import pageStyles from '@/app/page.module.css';
import jobRowStyles from './JobRow.module.css';

interface DirectoryRowProps {
  label: string;
  count: number;
  href: string;
}

export function DirectoryRow({ label, count, href }: DirectoryRowProps) {
  return (
    <div className={jobRowStyles.row}>
      <div className={jobRowStyles.cell}>
        <h3 className={jobRowStyles.jobTitle}>{label}</h3>
      </div>
      <div className={`${jobRowStyles.cell} ${jobRowStyles.date}`}>
        {count} {count === 1 ? 'Job' : 'Jobs'}
      </div>
      <div className={`${jobRowStyles.cell} ${jobRowStyles.actionCell}`}>
        <Link href={href} className={jobRowStyles.applyBtn} aria-label={`View jobs for ${label}`}>
          View Jobs
        </Link>
      </div>
    </div>
  );
}
