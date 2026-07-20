import React from 'react';
import { Metadata } from 'next';

const title = 'Contact Us | KarnatakaGovJobs';
const description = 'Get in touch with the KarnatakaGovJobs team.';
const url = '/contact';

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

export default function ContactPage() {
  return (
    <div className="container" style={{ padding: 'var(--spacing-16) var(--spacing-4)', minHeight: '60vh', maxWidth: '800px', textAlign: 'center' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: 'var(--spacing-8)' }}>Contact Us</h1>
      
      <div style={{ fontSize: '1.125rem', color: 'var(--color-text-secondary)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--spacing-6)' }}>
        <p>
          We would love to hear from you. Whether you have a question about a job notification, need assistance, or have feedback about our platform, please reach out.
        </p>
        
        <div style={{ 
          padding: 'var(--spacing-6)', 
          backgroundColor: 'var(--color-surface)', 
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-lg)',
          marginTop: 'var(--spacing-4)'
        }}>
          <h2 style={{ fontSize: '1.25rem', color: 'var(--color-text-primary)', marginBottom: 'var(--spacing-2)' }}>Email Us</h2>
          <p>
            You can reach us directly at: <br/>
            <a href="mailto:karunadatunes@gmail.com" style={{ color: 'var(--color-accent-red)', fontWeight: 600 }}>karunadatunes@gmail.com</a>
          </p>
        </div>
      </div>
    </div>
  );
}
