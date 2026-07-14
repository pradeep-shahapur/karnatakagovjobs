import React from 'react';
import { Metadata } from 'next';

const title = 'Disclaimer | KarnatakaGovJobs';
const description = 'Disclaimer for KarnatakaGovJobs platform.';
const url = '/disclaimer';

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

export default function DisclaimerPage() {
  return (
    <div className="container" style={{ padding: 'var(--spacing-16) var(--spacing-4)', maxWidth: '800px', minHeight: '60vh' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: 'var(--spacing-8)' }}>Disclaimer</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
        <p><strong>Last Updated:</strong> January 1, 2026</p>
        
        <h2>Not an Official Government Website</h2>
        <p><strong>KarnatakaGovJobs is NOT affiliated with, endorsed by, or sponsored by any government organization, department, or agency (State or Central).</strong></p>
        <p>We are an independent platform dedicated to aggregating and publishing job notifications from various official sources to help job seekers.</p>

        <h2>No Guarantee of Accuracy</h2>
        <p>While we make every effort to ensure the accuracy of the information provided on this platform, errors or omissions may occur. We do not guarantee the completeness, accuracy, or timeliness of the job postings, exam dates, syllabus, or any other content.</p>

        <h2>User Responsibility</h2>
        <p>Users are strictly advised to cross-verify all details, including eligibility criteria, application fees, and deadlines, directly from the official notification PDF and the official website of the recruiting organization before applying for any job.</p>

        <h2>No Liability</h2>
        <p>Under no circumstances shall KarnatakaGovJobs or its administrators be held liable for any direct, indirect, incidental, or consequential damages resulting from the use or inability to use the information provided on this website.</p>
      </div>
    </div>
  );
}
