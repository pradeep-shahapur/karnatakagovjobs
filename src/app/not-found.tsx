import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '70vh', textAlign: 'center', padding: 'var(--spacing-8)' }}>
      <h1 style={{ fontSize: '4rem', fontWeight: 700, color: 'var(--color-primary)', marginBottom: 'var(--spacing-4)' }}>404</h1>
      <h2 style={{ fontSize: '2rem', marginBottom: 'var(--spacing-4)' }}>Page Not Found</h2>
      <p style={{ fontSize: '1.125rem', color: 'var(--color-text-secondary)', marginBottom: 'var(--spacing-8)', maxWidth: '500px' }}>
        We couldn&apos;t find the page you were looking for. It might have been removed, renamed, or did not exist in the first place.
      </p>
      <Link href="/" style={{ 
        display: 'inline-flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        padding: '0 var(--spacing-6)', 
        height: '48px', 
        backgroundColor: 'var(--color-primary)', 
        color: 'white', 
        borderRadius: 'var(--radius-md)', 
        fontWeight: 600,
        textDecoration: 'none'
      }}>
        Return to Homepage
      </Link>
    </div>
  );
}
