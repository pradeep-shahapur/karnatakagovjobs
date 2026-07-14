import React from 'react';
import { login } from '@/actions/authActions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export default function AdminLoginPage({ searchParams }: { searchParams: { error?: string } }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', padding: 'var(--spacing-4)' }}>
      <Card style={{ width: '100%', maxWidth: '400px' }}>
        <CardHeader>
          <CardTitle style={{ textAlign: 'center' }}>Admin Login</CardTitle>
        </CardHeader>
        <CardContent>
          {searchParams?.error && (
            <div style={{ color: 'var(--color-accent-red)', backgroundColor: 'rgba(209, 50, 57, 0.1)', padding: 'var(--spacing-3)', borderRadius: 'var(--radius-md)', marginBottom: 'var(--spacing-4)', textAlign: 'center', fontSize: '0.875rem' }}>
              {searchParams.error === 'MissingFields' ? 'Email and password are required.' : searchParams.error}
            </div>
          )}
          <form action={login} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
            <Input 
              label="Email" 
              name="email" 
              type="email" 
              placeholder="admin@karnatakagovjobs.com" 
              required 
            />
            <Input 
              label="Password" 
              name="password" 
              type="password" 
              placeholder="••••••••" 
              required 
            />
            <Button type="submit" fullWidth style={{ marginTop: 'var(--spacing-2)' }}>
              Sign In
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
