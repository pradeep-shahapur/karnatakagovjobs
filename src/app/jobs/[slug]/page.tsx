import React from 'react';
import { notFound } from 'next/navigation';
import { createPublicClient } from '@/lib/supabase/public';
import { Metadata } from 'next';
import styles from './page.module.css';
import { Briefcase, MapPin, Calendar, FileText, Globe, ExternalLink, IndianRupee } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export const revalidate = 60;

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const supabase = createPublicClient();
  const { data: job } = await supabase
    .from('jobs')
    .select('seo_title, seo_description, published_at')
    .eq('slug', slug)
    .single();

  if (!job) return { title: 'Job Not Found' };

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://karnatakagovjobs.com';
  const jobUrl = `${baseUrl}/jobs/${slug}`;
  const title = `${job.seo_title} | KarnatakaGovJobs`;
  const description = job.seo_description || 'View details for this job notification.';

  return {
    title: job.seo_title,
    description: description,
    alternates: {
      canonical: jobUrl
    },
    openGraph: {
      title,
      description,
      url: jobUrl,
      type: 'article',
      publishedTime: job.published_at || undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    }
  };
}

export default async function JobDetailsPage({ params }: Props) {
  const { slug } = await params;
  const supabase = createPublicClient();

  // Fetch job details
  const { data: job } = await supabase
    .from('jobs')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'Published')
    .single();

  if (!job) {
    notFound();
  }

  const department = job.department;
  const locations = job.locations as string[] || [];
  const qualifications = job.qualifications as string[] || [];
  const categories = job.categories as string[] || [];
  const primaryLocation = locations.length > 0 ? locations.join(', ') : 'Various locations';

  const parseDateSafe = (dateString: string | null | undefined) => {
    if (!dateString) return undefined;
    const date = new Date(dateString);
    return isNaN(date.getTime()) ? undefined : date.toISOString();
  };

  return (
    <>
      <header className={styles.header}>
        <div className="container">
          <h1 className={styles.jobTitle}>{job.title}</h1>
          {department && <p className={styles.orgName}>{department}</p>}
          
          <div className={styles.metaGrid}>
            {job.job_type && (
              <div className={styles.metaItem}>
                <Briefcase className={styles.metaIcon} size={20} aria-hidden="true" />
                <span>{job.job_type}</span>
              </div>
            )}
            {primaryLocation !== 'Various locations' && (
              <div className={styles.metaItem}>
                <MapPin className={styles.metaIcon} size={20} aria-hidden="true" />
                <span>{primaryLocation}</span>
              </div>
            )}
            {job.salary && (
              <div className={styles.metaItem}>
                <IndianRupee className={styles.metaIcon} size={20} aria-hidden="true" />
                <span>{job.salary}</span>
              </div>
            )}
            {job.last_date && (
              <div className={styles.metaItem}>
                <Calendar className={styles.metaIcon} size={20} aria-hidden="true" />
                <span>Last Date: {new Date(job.last_date).toLocaleDateString()}</span>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="container">
        <div className={styles.contentGrid}>
          <div>
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Overview</h2>
              {job.description && (
                <div style={{ marginBottom: 'var(--spacing-6)', lineHeight: 1.6, color: 'var(--color-text-secondary)', whiteSpace: 'pre-wrap', wordBreak: 'break-word', overflowWrap: 'break-word' }}>
                  {job.description}
                </div>
              )}
              <table className={styles.infoTable}>
                <tbody>
                  <tr>
                    <th>Department</th>
                    <td>{department || 'N/A'}</td>
                  </tr>
                  <tr>
                    <th>Post Name</th>
                    <td>{job.title}</td>
                  </tr>
                  <tr>
                    <th>Total Vacancies</th>
                    <td>{job.posts || 'Various'} Posts</td>
                  </tr>
                  <tr>
                    <th>Job Location</th>
                    <td>{locations.length > 0 ? locations.join(', ') : 'Various locations'}</td>
                  </tr>
                  <tr>
                    <th>Job Type</th>
                    <td>{job.job_type}</td>
                  </tr>
                  <tr>
                    <th>Salary</th>
                    <td>{job.salary || 'As per norms'}</td>
                  </tr>
                </tbody>
              </table>
            </section>

            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Eligibility Criteria</h2>
              <table className={styles.infoTable}>
                <tbody>
                  <tr>
                    <th>Education Qualification</th>
                    <td>
                      {qualifications.length > 0 
                        ? qualifications.join(', ') 
                        : 'Refer to official notification for detailed eligibility, location and category information.'}
                    </td>
                  </tr>
                  <tr>
                    <th>Category</th>
                    <td>
                      {categories.length > 0 
                        ? categories.join(', ') 
                        : 'Refer to official notification for detailed eligibility, location and category information.'}
                    </td>
                  </tr>
                </tbody>
              </table>
            </section>

            {job.application_fee && (
              <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Application Fee</h2>
                <div style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', overflowWrap: 'break-word', lineHeight: 1.6, color: 'var(--color-text-secondary)' }}>
                  {job.application_fee}
                </div>
              </section>
            )}

            {job.important_dates && (
              <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Important Dates</h2>
                <div style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', overflowWrap: 'break-word', lineHeight: 1.6, color: 'var(--color-text-secondary)' }}>
                  {job.important_dates}
                </div>
              </section>
            )}

            {job.age_limit && (
              <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Age Limit</h2>
                <div style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', overflowWrap: 'break-word', lineHeight: 1.6, color: 'var(--color-text-secondary)' }}>
                  {job.age_limit}
                </div>
              </section>
            )}

            {job.selection_process && (
              <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Selection Process</h2>
                <div style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', overflowWrap: 'break-word', lineHeight: 1.6, color: 'var(--color-text-secondary)' }}>
                  {job.selection_process}
                </div>
              </section>
            )}

            {job.vacancy_details && (
              <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Vacancy Details</h2>
                <div style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', overflowWrap: 'break-word', lineHeight: 1.6, color: 'var(--color-text-secondary)' }}>
                  {job.vacancy_details}
                </div>
              </section>
            )}
          </div>

          <aside>
            <Card className={styles.sidebarCard}>
              <CardContent style={{ padding: 'var(--spacing-6)' }}>
                <div className={styles.actionLinks}>
                  {job.apply_online_url ? (
                    <a href={job.apply_online_url} target="_blank" rel="noopener noreferrer" className={`${styles.linkItem} ${styles.applyButton}`}>
                      <ExternalLink size={20} aria-hidden="true" />
                      <span>Apply Online</span>
                    </a>
                  ) : (
                    <div className={`${styles.linkItem} ${styles.applyButton}`} style={{ opacity: 0.6, cursor: 'not-allowed' }}>
                      <ExternalLink size={20} aria-hidden="true" />
                      <span>Apply Link Not Available</span>
                    </div>
                  )}

                  {job.official_notification_url && (
                    <a href={job.official_notification_url} target="_blank" rel="noopener noreferrer" className={styles.linkItem}>
                      <FileText className={styles.linkIcon} size={20} aria-hidden="true" />
                      <span>Official Notification</span>
                    </a>
                  )}
                  {job.official_website && (
                    <a href={job.official_website} target="_blank" rel="noopener noreferrer" className={styles.linkItem}>
                      <Globe className={styles.linkIcon} size={20} aria-hidden="true" />
                      <span>Official Website</span>
                    </a>
                  )}
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>

      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "JobPosting",
            "title": job.title,
            "description": job.seo_description,
            "identifier": {
              "@type": "PropertyValue",
              "name": department,
              "value": job.id
            },
            "datePosted": parseDateSafe(job.published_at),
            "validThrough": parseDateSafe(job.last_date),
            "employmentType": job.job_type === 'Full Time' ? 'FULL_TIME' : job.job_type === 'Part Time' ? 'PART_TIME' : job.job_type === 'Contract' ? 'CONTRACTOR' : 'INTERN',
            "hiringOrganization": {
              "@type": "Organization",
              "name": department,
              "sameAs": job.official_website,
              "logo": "https://karnatakagovjobs.com/icon.png"
            },
            "jobLocation": {
              "@type": "Place",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": primaryLocation,
                "addressRegion": "KA",
                "addressCountry": "IN"
              }
            },
            "baseSalary": job.salary ? {
              "@type": "MonetaryAmount",
              "currency": "INR",
              "value": {
                "@type": "QuantitativeValue",
                "value": job.salary,
                "unitText": "MONTH"
              }
            } : undefined,
            "applicantLocationRequirements": {
              "@type": "Country",
              "name": "India"
            }
          })
        }}
      />
    </>
  );
}
