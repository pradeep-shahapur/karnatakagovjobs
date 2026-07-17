'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import styles from './Header.module.css';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <div className={styles.stripe}></div>
      <header className={styles.header}>
        <div className={styles.logo}>
          <div className={styles.seal}><span>ಕ</span></div>
          <div className={styles.logoText}>
            <Link href="/" className={styles.brand} onClick={() => setIsMenuOpen(false)}><span>Karnataka</span>GovJobs</Link>
            <div className={styles.tag}>Latest Government Job Notifications</div>
          </div>
        </div>
        
        <nav className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`} aria-label="Main Navigation">
          <Link href="/karnataka-government-jobs" onClick={() => setIsMenuOpen(false)}>Karnataka Jobs</Link>
          <Link href="/central-government-jobs" onClick={() => setIsMenuOpen(false)}>Central Jobs</Link>
          <Link href="/private-jobs" onClick={() => setIsMenuOpen(false)}>Private Jobs</Link>
        </nav>

        <div className={styles.actions}>
          <Link href="/search" className={styles.searchBtn} aria-label="Search Jobs" onClick={() => setIsMenuOpen(false)}>
            Search
          </Link>
          <button 
            className={styles.hamburgerBtn} 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>
    </>
  );
}
