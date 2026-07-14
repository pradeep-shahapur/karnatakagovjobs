import React from 'react';
import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  return (
    <>
      <div className={styles.stripe}></div>
      <header className={styles.header}>
        <div className={styles.logo}>
          <div className={styles.seal}><span>ಕ</span></div>
          <div className={styles.logoText}>
            <Link href="/" className={styles.brand}><span>Karnataka</span>GovJobs</Link>
            <div className={styles.tag}>Latest Government Job Notifications</div>
          </div>
        </div>
        <nav className={styles.nav} aria-label="Main Navigation">
          <Link href="/karnataka-government-jobs">Karnataka Jobs</Link>
          <Link href="/central-government-jobs">Central Jobs</Link>
          <Link href="/private-jobs">Private Jobs</Link>
        </nav>
        <Link href="/search" className={styles.searchBtn} aria-label="Search Jobs">Search</Link>
      </header>
    </>
  );
}
