import React from 'react';
import Link from 'next/link';
import styles from './JobCard.module.css';
import { Card, CardContent } from './Card';
import { MapPin, Briefcase, Calendar, ChevronRight } from 'lucide-react';
import { Database } from '@/types/database.types';

type Job = Database['public']['Tables']['jobs']['Row'];
export type PartialJob = Partial<Job> & Pick<Job, 'id' | 'title' | 'slug'>;

interface JobCardProps {
  job: PartialJob;
  department?: string | null;
}

export function JobCard({ job, department }: JobCardProps) {
  const locations = job.locations as string[] || [];
  const primaryLocation = locations.length > 0 ? locations.join(', ') : 'Various locations';

  const formattedDate = job.last_date 
    ? new Date(job.last_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    : 'N/A';

  return (
    <Card className={styles.jobCard}>
      <Link href={`/jobs/${job.slug}`} className={styles.jobLink} aria-label={`View details for ${job.title}`}>
        <CardContent className={styles.cardContent}>
          <div className={styles.jobHeader}>
            <h3 className={styles.title}>{job.title}</h3>
            {department && (
              <p className={styles.organization}>{department}</p>
            )}
          </div>
          
          <div className={styles.metaList}>
            <div className={styles.metaRow}>
              {job.job_type && (
                <div className={styles.metaItem}>
                  <Briefcase size={15} strokeWidth={1.5} />
                  <span>{job.job_type}</span>
                </div>
              )}
              {primaryLocation !== 'Various locations' && (
                 <div className={styles.metaItem}>
                 <MapPin size={15} strokeWidth={1.5} />
                 <span>{primaryLocation}</span>
               </div>
              )}
            </div>
            <div className={styles.metaBottom}>
              <div className={styles.metaItem}>
                <Calendar size={15} strokeWidth={1.5} />
                <span>Last Date: {formattedDate}</span>
              </div>
              <div className={styles.actionIcon}>
                <ChevronRight size={18} strokeWidth={2} />
              </div>
            </div>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}
