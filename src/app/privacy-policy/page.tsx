import React from 'react';
import { Metadata } from 'next';

const title = 'Privacy Policy | KarnatakaGovJobs';
const description = 'Privacy Policy for KarnatakaGovJobs platform.';
const url = '/privacy-policy';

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

export default function PrivacyPolicyPage() {
  return (
    <div className="container" style={{ padding: 'var(--spacing-16) var(--spacing-4)', maxWidth: '800px', minHeight: '60vh' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: 'var(--spacing-8)' }}>Privacy Policy</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
        <p><strong>Effective Date:</strong> January 1, 2026</p>
        
        <h2>1. Introduction</h2>
        <p>Welcome to KarnatakaGovJobs. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.</p>

        <h2>2. Data We Collect</h2>
        <p>As a job publishing platform, we primarily provide information. We do not require users to create accounts to view job postings. We may collect non-identifiable analytics data (like IP addresses, browser types, and pages visited) to improve our service.</p>

        <h2>3. How We Use Your Data</h2>
        <p>Any analytics data collected is used solely to improve the user experience, understand traffic patterns, and ensure the security of our platform.</p>

        <h2>4. Third-Party Links</h2>
        <p>Our website contains links to official government websites, private company portals, and application forms. Clicking on those links may allow third parties to collect or share data about you. We do not control these third-party websites and are not responsible for their privacy statements.</p>

        <h2>5. Contact Us</h2>
        <p>If you have any questions about this privacy policy or our privacy practices, please contact us at karunadatunes@gmail.com.</p>
      </div>
    </div>
  );
}
