import React from 'react';
import { Metadata } from 'next';

const title = 'Terms of Service | KarnatakaGovJobs';
const description = 'Terms of Service for KarnatakaGovJobs platform.';
const url = '/terms-of-service';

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

export default function TermsOfServicePage() {
  return (
    <div className="container" style={{ padding: 'var(--spacing-16) var(--spacing-4)', maxWidth: '800px', minHeight: '60vh' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: 'var(--spacing-8)' }}>Terms of Service</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
        <p><strong>Effective Date:</strong> January 1, 2026</p>
        
        <h2>1. Acceptance of Terms</h2>
        <p>By accessing and using KarnatakaGovJobs.com, you accept and agree to be bound by the terms and provision of this agreement.</p>

        <h2>2. Description of Service</h2>
        <p>KarnatakaGovJobs provides a platform to discover government and private job notifications. We do not act as recruiters or employers. We merely publish information collected from official sources for the convenience of job seekers.</p>

        <h2>3. Accuracy of Information</h2>
        <p>While we strive to ensure that all information published on our platform is accurate and up to date, we do not guarantee the completeness, accuracy, or reliability of any job postings. Users are strongly advised to verify details directly on the official employer&apos;s website before applying.</p>

        <h2>4. User Conduct</h2>
        <p>You agree not to use the platform for any unlawful purpose or in any way that could damage, disable, overburden, or impair our servers or networks.</p>

        <h2>5. Modifications to Service</h2>
        <p>We reserve the right to modify or discontinue, temporarily or permanently, the service (or any part thereof) with or without notice at any time.</p>
      </div>
    </div>
  );
}
