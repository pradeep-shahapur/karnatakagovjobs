import React from 'react';
import { Metadata } from 'next';

const title = 'Accessibility | KarnatakaGovJobs';
const description = 'Our commitment to website accessibility.';
const url = '/accessibility';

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

export default function AccessibilityPage() {
  return (
    <div className="container" style={{ padding: 'var(--spacing-16) var(--spacing-4)', minHeight: '60vh', maxWidth: '800px' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: 'var(--spacing-8)' }}>Accessibility Statement</h1>
      
      <div style={{ fontSize: '1.125rem', color: 'var(--color-text-secondary)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
        <p>
          KarnatakaGovJobs is committed to ensuring digital accessibility for people with disabilities. We are continually improving the user experience for everyone and applying the relevant accessibility standards.
        </p>
        
        <h2 style={{ fontSize: '1.5rem', color: 'var(--color-text-primary)', marginTop: 'var(--spacing-4)', marginBottom: 'var(--spacing-2)' }}>Measures to support accessibility</h2>
        <ul style={{ listStyleType: 'disc', paddingLeft: 'var(--spacing-6)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
          <li>Include accessibility throughout our internal policies.</li>
          <li>Ensure our website maintains high contrast ratios and clear typography.</li>
          <li>Support keyboard navigation across critical user flows.</li>
          <li>Provide clear structure and semantic HTML for screen readers.</li>
        </ul>

        <h2 style={{ fontSize: '1.5rem', color: 'var(--color-text-primary)', marginTop: 'var(--spacing-4)', marginBottom: 'var(--spacing-2)' }}>Feedback</h2>
        <p>
          We welcome your feedback on the accessibility of KarnatakaGovJobs. Please let us know if you encounter accessibility barriers on our website:
        </p>
        <p>
          Email: <a href="mailto:karunadatunes@gmail.com" style={{ color: 'var(--color-accent-red)', fontWeight: 600 }}>karunadatunes@gmail.com</a>
        </p>
      </div>
    </div>
  );
}
