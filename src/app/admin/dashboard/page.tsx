import React from 'react';
import { createClient } from '@/lib/supabase/server';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default async function AdminDashboard() {
  const supabase = await createClient();
  
  // Fetch some stats
  const { count: jobsCount } = await supabase.from('jobs').select('*', { count: 'exact', head: true });
  
  const { data: recentJobs } = await supabase
    .from('jobs')
    .select('id, title, status, created_at, published_at')
    .order('created_at', { ascending: false })
    .limit(5);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-8)' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Dashboard</h1>
        <Button as={Link} href="/admin/jobs/new">Add New Job</Button>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--spacing-6)', marginBottom: 'var(--spacing-10)' }}>
        <Card>
          <CardContent style={{ padding: 'var(--spacing-6)' }}>
            <h3 style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--spacing-2)' }}>Total Jobs</h3>
            <p style={{ fontSize: '2rem', fontWeight: 700 }}>{jobsCount || 0}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Jobs</CardTitle>
        </CardHeader>
        <CardContent>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ 
              width: '100%', 
              borderCollapse: 'separate', 
              borderSpacing: 0,
              border: '1px solid var(--color-border, #e2e8f0)',
              borderRadius: 'var(--radius-md, 8px)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-sm, 0 1px 2px rgba(0,0,0,0.05))',
              backgroundColor: 'var(--color-surface, #ffffff)',
              textAlign: 'left'
            }}>
              <thead style={{ backgroundColor: 'var(--color-background, #f8fafc)' }}>
                <tr>
                  <th style={{ padding: 'var(--spacing-4, 16px)', fontWeight: 600, color: 'var(--color-text-primary, #1e293b)', borderBottom: '1px solid var(--color-border, #e2e8f0)', borderRight: '1px solid var(--color-border, #e2e8f0)' }}>Title</th>
                  <th style={{ padding: 'var(--spacing-4, 16px)', fontWeight: 600, color: 'var(--color-text-primary, #1e293b)', borderBottom: '1px solid var(--color-border, #e2e8f0)', borderRight: '1px solid var(--color-border, #e2e8f0)' }}>Status</th>
                  <th style={{ padding: 'var(--spacing-4, 16px)', fontWeight: 600, color: 'var(--color-text-primary, #1e293b)', borderBottom: '1px solid var(--color-border, #e2e8f0)' }}>Created</th>
                </tr>
              </thead>
              <tbody>
                {recentJobs?.map((job, index) => (
                  <tr key={job.id} style={{ backgroundColor: index % 2 === 0 ? 'transparent' : 'rgba(0,0,0,0.015)' }}>
                    <td style={{ padding: 'var(--spacing-4, 16px)', borderBottom: '1px solid var(--color-border, #e2e8f0)', borderRight: '1px solid var(--color-border, #e2e8f0)' }}>{job.title}</td>
                    <td style={{ padding: 'var(--spacing-4, 16px)', borderBottom: '1px solid var(--color-border, #e2e8f0)', borderRight: '1px solid var(--color-border, #e2e8f0)' }}>
                      <span style={{ 
                        padding: '4px 10px', 
                        borderRadius: 'var(--radius-full)', 
                        fontSize: '0.75rem', 
                        fontWeight: 600,
                        backgroundColor: job.status === 'Published' ? 'rgba(46, 125, 50, 0.1)' : 'rgba(245, 127, 23, 0.1)',
                        color: job.status === 'Published' ? 'var(--color-success, #2e7d32)' : 'var(--color-warning, #f57f17)'
                      }}>
                        {job.status}
                      </span>
                    </td>
                    <td style={{ padding: 'var(--spacing-4, 16px)', borderBottom: '1px solid var(--color-border, #e2e8f0)' }}>{new Date(job.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
                {!recentJobs?.length && (
                  <tr>
                    <td colSpan={3} style={{ padding: 'var(--spacing-6)', textAlign: 'center', color: 'var(--color-text-secondary, #64748b)' }}>
                      No jobs found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
