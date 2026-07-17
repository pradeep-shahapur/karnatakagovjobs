import React from 'react';
import { Send } from 'lucide-react';
import styles from './TelegramCTA.module.css';

export function TelegramCTA() {
  return (
    <div className={styles.ctaContainer}>
      <div className={styles.content}>
        <div className={styles.iconWrapper}>
          <Send size={26} strokeWidth={1.5} className={styles.icon} />
        </div>
        <div className={styles.textWrapper}>
          <h2 className={styles.title}>Get Instant Job Alerts</h2>
          <p className={styles.description}>
            Join our official Telegram channel and never miss an important recruitment notification again.
          </p>
        </div>
      </div>
      <a 
        href="https://t.me/karnatakagovjobs" 
        target="_blank" 
        rel="noopener noreferrer" 
        className={styles.button}
      >
        Join Channel Now
      </a>
    </div>
  );
}
