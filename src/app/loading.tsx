export default function Loading() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '50vh', padding: 'var(--spacing-8)' }}>
      <div className="spinner" style={{ 
        width: '40px', 
        height: '40px', 
        border: '3px solid rgba(0, 82, 204, 0.1)', 
        borderTopColor: 'var(--color-primary)', 
        borderRadius: '50%', 
        animation: 'spin 1s linear infinite' 
      }} />
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
      <p style={{ marginTop: 'var(--spacing-4)', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Loading...</p>
    </div>
  );
}
