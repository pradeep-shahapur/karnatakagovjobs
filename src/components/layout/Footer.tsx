import React from 'react';
import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.footGrid}>
        <div>
          <div className={styles.brand}>KarnatakaGovJobs</div>
          <p>The most trusted platform for verified government and private job notifications in Karnataka.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <Link href="/karnataka-government-jobs">Karnataka Govt Jobs</Link>
          <Link href="/central-government-jobs">Central Govt Jobs</Link>
          <Link href="/private-jobs">Private Jobs</Link>
        </div>
        <div>
          <h4>Legal</h4>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-of-service">Terms of Service</Link>
          <Link href="/disclaimer">Disclaimer</Link>
          <Link href="/accessibility">Accessibility</Link>
        </div>
        <div>
          <h4>Company</h4>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Contact</Link>
          <a
            href="https://t.me/KarnatakaGovJobs"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 3 2.5 10.6c-1 .4-1 1.8.1 2.1l4.8 1.5 1.9 6.1c.3.9 1.5 1.1 2.1.4l2.7-3 4.9 3.7c.8.6 2 .2 2.2-.8l3.4-16c.2-1-.9-1.7-1.6-1.4Zm-11.5 12-1.1 3.4-.8-3.7 9.7-8.7c.3-.2 0-.6-.3-.4L8.1 13.2Z"/></svg>
            Telegram Channel
          </a>
        </div>
      </div>
      <div className={styles.footBottom}>
        <span>&copy; {currentYear} KarnatakaGovJobs. All rights reserved.</span>
        <span>Made with <span style={{color: 'var(--garnet)'}}>♥</span> in Karnataka</span>
      </div>
    </footer>
  );
}
