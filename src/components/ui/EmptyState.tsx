import React from 'react';
import { Search } from 'lucide-react';
import styles from './EmptyState.module.css';

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
}

export function EmptyState({ 
  title = "No results found", 
  description = "We couldn't find anything matching your criteria. Please try again with different filters.",
  icon = <Search size={48} />
}: EmptyStateProps) {
  return (
    <div className={styles.emptyState}>
      <div className={styles.iconWrapper}>
        {icon}
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
    </div>
  );
}
