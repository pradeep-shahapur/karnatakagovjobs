import React from 'react';
import { login } from '@/actions/authActions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export default function AdminLoginPage({ searchParams }: { searchParams: { error?: string } }) {
  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh', 
      padding: 'var(--spacing-4)',
      backgroundColor: 'var(--sand)',
      backgroundImage: 'radial-gradient(var(--rule) 1px, transparent 1px)',
      backgroundSize: '24px 24px'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '440px',
        animation: 'fadeIn var(--transition-normal) forwards'
      }}>
        <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-6)' }}>
          <h1 style={{ 
            fontSize: '1.75rem', 
            fontWeight: '700', 
            color: 'var(--maroon-dark)',
            letterSpacing: '-0.02em',
            marginBottom: 'var(--spacing-2)'
          }}>
            Administration
          </h1>
          <p style={{ color: 'var(--ink-soft)', fontSize: '0.95rem' }}>
            Enter your credentials to access the portal
          </p>
        </div>

        <Card style={{ 
          boxShadow: 'var(--shadow-lg, 0 10px 25px rgba(0,0,0,0.05))', 
          border: '1px solid rgba(0,0,0,0.08)',
          borderRadius: 'var(--radius-xl)',
          overflow: 'hidden',
          backgroundColor: 'var(--paper)',
          position: 'relative'
        }}>
          {/* Top accent line */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '4px',
            background: 'linear-gradient(90deg, var(--maroon) 0%, var(--gold) 100%)'
          }}></div>
          
          <CardHeader style={{ 
            padding: 'var(--spacing-8) var(--spacing-8) var(--spacing-4)',
            borderBottom: '1px solid rgba(0,0,0,0.04)'
          }}>
            <CardTitle style={{ 
              textAlign: 'center', 
              fontSize: '1.25rem',
              color: 'var(--ink)',
              fontWeight: '600'
            }}>
              Sign In
            </CardTitle>
          </CardHeader>
          
          <CardContent style={{ padding: 'var(--spacing-6) var(--spacing-8) var(--spacing-8)' }}>
            {searchParams?.error && (
              <div style={{ 
                color: 'var(--garnet)', 
                backgroundColor: 'rgba(163, 39, 59, 0.08)', 
                padding: 'var(--spacing-3)', 
                borderRadius: 'var(--radius-md)', 
                marginBottom: 'var(--spacing-6)', 
                textAlign: 'center', 
                fontSize: '0.875rem',
                border: '1px solid rgba(163, 39, 59, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 'var(--spacing-2)'
              }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                {searchParams.error === 'MissingFields' ? 'Email and password are required.' : searchParams.error}
              </div>
            )}
            
            <form action={login} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-5)' }}>
              <div>
                <Input 
                  label="Email Address" 
                  name="email" 
                  type="email" 
                  placeholder="admin@karnatakagovjobs.com" 
                  required 
                />
              </div>
              
              <div>
                <Input 
                  label="Password" 
                  name="password" 
                  type="password" 
                  placeholder="••••••••" 
                  required 
                />
              </div>
              
              <Button type="submit" fullWidth style={{ 
                marginTop: 'var(--spacing-4)', 
                padding: '12px',
                fontSize: '1rem',
                fontWeight: '600',
                backgroundColor: 'var(--maroon)',
                color: 'var(--paper)',
                borderRadius: 'var(--radius-md)',
                boxShadow: '0 4px 12px rgba(22, 38, 74, 0.2)',
                transition: 'all var(--transition-fast)'
              }}>
                Sign In to Dashboard
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
