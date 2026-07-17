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
          Welcome to KarnatakaGovJobs, your trusted platform for verified government and private job notifications across Karnataka.
        </p>
        <p>
          Our mission is to make job searching simple, reliable, and accessible. We collect and organize official recruitment notifications from Karnataka Government departments, Central Government organizations, public sector undertakings, and trusted private employers into one easy-to-use platform.
        </p>
        <p>
          Every job notification is carefully reviewed before publication, ensuring you receive accurate information, important dates, eligibility details, and official application links in one place.
        </p>
        <p>
          Whether you&apos;re preparing for government exams or exploring private career opportunities, KarnatakaGovJobs is committed to helping you stay informed with timely and trustworthy updates.
        </p>
      </div>
    </div>
  );
}
