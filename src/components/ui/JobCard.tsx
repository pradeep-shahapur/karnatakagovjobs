import React from 'react';
import Link from 'next/link';
import styles from './JobCard.module.css';
import { Card, CardContent } from './Card';
import { MapPin, Briefcase, Calendar, ChevronRight } from 'lucide-react';
import { Database } from '@/types/database.types';

type Job = Database['public']['Tables']['jobs']['Row'];

interface JobCardProps {
  job: Job;
  department?: string;
}

export function JobCard({ job, department }: JobCardProps) {
  const locations = job.locations as string[] || [];
  const primaryLocation = locations.length > 0 ? locations.join(', ') : 'Various locations';

  return (
    <Card className={styles.jobCard}>
      <Link href={`/jobs/${job.slug}`} className={styles.jobLink}>
        <CardContent className={styles.cardContent}>
          <div className={styles.jobInfo}>
            <h3 className={styles.title}>{job.title}</h3>
            {department && (
              <p className={styles.organization}>{department}</p>
            )}
            
            <div className={styles.metaList}>
              {job.job_type && (
                <div className={styles.metaItem}>
                  <Briefcase size={16} />
                  <span>{job.job_type}</span>
                </div>
              )}
              {primaryLocation !== 'Various locations' && (
                 <div className={styles.metaItem}>
                 <MapPin size={16} />
                 <span>{primaryLocation}</span>
               </div>
              )}
              {job.last_date && (
                <div className={styles.metaItem}>
                  <Calendar size={16} />
                  <span>Last Date: {new Date(job.last_date).toLocaleDateString()}</span>
                </div>
              )}
            </div>
          </div>
          
          <div className={styles.actionIcon}>
            <ChevronRight size={24} />
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}
