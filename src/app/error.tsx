'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/Button';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center', padding: 'var(--spacing-8)' }}>
      <h2 style={{ fontSize: '2rem', marginBottom: 'var(--spacing-4)', color: 'var(--color-text-primary)' }}>Something went wrong!</h2>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--spacing-8)' }}>
        We encountered an unexpected error while processing your request. Our team has been notified.
      </p>
      <div style={{ display: 'flex', gap: 'var(--spacing-4)' }}>
        <Button onClick={() => reset()}>
          Try again
        </Button>
      </div>
    </div>
  );
}
