import React from 'react';
import Link from 'next/link';
import styles from './DirectoryGrid.module.css';

interface DirectoryGridProps {
  title: string;
  items: { label: string; href: string }[];
}

export function DirectoryGrid({ title, items }: DirectoryGridProps) {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>{title}</h1>
      <div className={styles.grid}>
        {items.map((item, idx) => (
          <Link key={idx} href={item.href} className={styles.card}>
            <span className={styles.label}>{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
