import React from 'react';
import { createClient } from '@/lib/supabase/server';
import JobForm from './JobForm';

export default async function NewJobPage() {
  return (
    <div>
      <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: 'var(--spacing-8)' }}>Publish New Job</h1>
      <JobForm />
    </div>
  );
}
