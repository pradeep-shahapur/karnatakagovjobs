import React from 'react';
import Link from 'next/link';
import { Landmark, MapPin, GraduationCap, Briefcase, Star } from 'lucide-react';
import styles from './BrowseJobs.module.css';

export function BrowseJobs() {
  const cards = [
    {
      title: 'Departments',
      icon: <Landmark size={22} strokeWidth={1.5} />,
      href: '/departments'
    },
    {
      title: 'Districts',
      icon: <MapPin size={22} strokeWidth={1.5} />,
      href: '/districts'
    },
    {
      title: 'Qualifications',
      icon: <GraduationCap size={22} strokeWidth={1.5} />,
      href: '/qualifications'
    },
    {
      title: 'Job Types',
      icon: <Briefcase size={22} strokeWidth={1.5} />,
      href: '/job-types'
    },
    {
      title: 'Top Categories',
      icon: <Star size={22} strokeWidth={1.5} />,
      href: '/categories'
    }
  ];

  return (
    <div className={styles.section}>
      <h2 className={styles.sectionTitle}>Browse Jobs</h2>
      <div className={styles.grid}>
        {cards.map((card, idx) => (
          <Link key={idx} href={card.href} className={styles.card}>
            <div className={styles.iconWrapper}>{card.icon}</div>
            <div className={styles.content}>
              <h3 className={styles.title}>{card.title}</h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
