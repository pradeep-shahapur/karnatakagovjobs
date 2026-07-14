import React from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { LayoutDashboard, FileText, Map, Tag, LogOut, Settings, GraduationCap } from 'lucide-react';
import { logout } from '@/actions/authActions';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // If not logged in, but not on login page, middleware should handle it.
  // But just in case:
  if (!user) {
    // Only redirect if not already on login page
    // Layout doesn't have pathname, but middleware protects it.
    // Assuming this layout wraps all /admin routes.
    // Oh wait, /admin/login is also wrapped by this layout if placed in /app/admin/layout.tsx
    // So we need to ensure the layout handles the login page differently, or we place it in /app/admin/(dashboard)/layout.tsx
  }

  // To prevent wrapping login page with Sidebar, let's create a Client Component or conditionally render.
  // Wait, better approach is placing Dashboard routes inside `app/admin/(protected)` but to keep it simple, I'll just check if it's the dashboard.

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--color-surface)' }}>
      {/* Simple Sidebar */}
      {user && (
        <aside style={{ width: '250px', backgroundColor: 'var(--color-background)', borderRight: '1px solid var(--color-border)', padding: 'var(--spacing-6)' }}>
          <div style={{ marginBottom: 'var(--spacing-8)' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Admin Panel</h2>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>{user.email}</p>
          </div>
          
          <nav style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
            <Link href="/admin/dashboard" style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-3)', padding: 'var(--spacing-3)', borderRadius: 'var(--radius-md)', fontWeight: 500 }}>
              <LayoutDashboard size={20} /> Dashboard
            </Link>
            <Link href="/admin/jobs/new" style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-3)', padding: 'var(--spacing-3)', borderRadius: 'var(--radius-md)', fontWeight: 500 }}>
              <FileText size={20} /> Add Job
            </Link>

            <form action={logout} style={{ marginTop: 'auto' }}>
              <button type="submit" style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-3)', padding: 'var(--spacing-3)', width: '100%', color: 'var(--color-accent-red)', fontWeight: 500 }}>
                <LogOut size={20} /> Logout
              </button>
            </form>
          </nav>
        </aside>
      )}
      
      <main style={{ flex: 1, padding: 'var(--spacing-8)' }}>
        {children}
      </main>
    </div>
  );
}
