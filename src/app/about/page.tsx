import React from 'react';
import { Metadata } from 'next';

const title = 'About Us | KarnatakaGovJobs';
const description = 'Learn more about KarnatakaGovJobs, the trusted platform for verified government and private job notifications.';
const url = '/about';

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

export default function AboutPage() {
  return (
    <div className="container" style={{ padding: 'var(--spacing-16) var(--spacing-4)', minHeight: '60vh', maxWidth: '800px' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: 'var(--spacing-8)' }}>About Us</h1>
      
      <div style={{ fontSize: '1.125rem', color: 'var(--color-text-secondary)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
        <p>
          Welcome to KarnatakaGovJobs. Our mission is to provide the most reliable, verified, and timely updates on government and private job notifications across Karnataka.
        </p>
        <p>
          Finding the right career opportunity should not be complicated. We curate notifications from KPSC, KSP, and various central and state departments into a single, clean, and accessible platform.
        </p>
        <p>
          We take pride in keeping our platform clutter-free and easy to navigate so that you can focus on your preparation and application process.
        </p>
      </div>
    </div>
  );
}
