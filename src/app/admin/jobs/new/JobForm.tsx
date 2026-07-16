'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { publishJob } from '@/actions/adminActions';
import { JobFormValues } from '@/lib/validators';

export default function JobForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    const formData = new FormData(e.currentTarget);
    
    const parseCommaSeparated = (str: string) => str ? str.split(',').map(s => s.trim()).filter(Boolean) : [];
    
    const locations = parseCommaSeparated(formData.get('locations') as string);
    const qualifications = parseCommaSeparated(formData.get('qualifications') as string);
    const categories = parseCommaSeparated(formData.get('categories') as string);

    const data: JobFormValues = {
      title: formData.get('title') as string,
      department: formData.get('department') as string,
      sector: formData.get('sector') as JobFormValues['sector'],
      job_type: formData.get('job_type') as JobFormValues['job_type'],
      posts: formData.get('posts') ? parseInt(formData.get('posts') as string) : null,
      salary: (formData.get('salary') as string) || null,
      locations: locations,
      last_date: (formData.get('last_date') as string) || null,
      important_dates: (formData.get('important_dates') as string) || undefined,
      application_fee: (formData.get('application_fee') as string) || undefined,
      age_limit: (formData.get('age_limit') as string) || undefined,
      selection_process: (formData.get('selection_process') as string) || undefined,
      vacancy_details: (formData.get('vacancy_details') as string) || undefined,
      official_notification_url: (formData.get('official_notification_url') as string) || '',
      official_website: (formData.get('official_website') as string) || undefined,
      apply_online_url: (formData.get('apply_online_url') as string) || '',
      description: (formData.get('description') as string) || undefined,
      is_featured: formData.get('is_featured') === 'on',
      status: formData.get('status') as JobFormValues['status'],
      qualifications: qualifications,
      categories: categories
    };

    try {
      const result = await publishJob(data);
      if (result && !result.success) {
        setError(result.error || 'Validation failed. Please check your inputs.');
        if (result.errors) {
          console.error(result.errors);
        }
      }
    } catch (err) {
      console.error(err);
      setError('An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardContent style={{ paddingTop: 'var(--spacing-6)' }}>
        {error && <div style={{ color: 'var(--color-accent-red)', marginBottom: 'var(--spacing-4)', padding: 'var(--spacing-3)', backgroundColor: 'rgba(211, 47, 47, 0.1)', borderRadius: 'var(--radius-md)' }}>{error}</div>}
        
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 'var(--spacing-6)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #e2e8f0', backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
            <tbody>
              <tr>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0', borderRight: '1px solid #e2e8f0', width: '200px', fontWeight: 500 }}>Job Title *</td>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0' }}>
                  <input type="text" name="title" required placeholder="e.g. Assistant Engineer" style={{ width: '100%', height: '40px', padding: '0 var(--spacing-3)', border: '1px solid #e2e8f0', borderRadius: 'var(--radius-md)' }} />
                </td>
              </tr>
              <tr>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0', borderRight: '1px solid #e2e8f0', fontWeight: 500 }}>Department *</td>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0' }}>
                  <input type="text" name="department" required placeholder="e.g. Karnataka Public Service Commission" style={{ width: '100%', height: '40px', padding: '0 var(--spacing-3)', border: '1px solid #e2e8f0', borderRadius: 'var(--radius-md)' }} />
                </td>
              </tr>
              <tr>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0', borderRight: '1px solid #e2e8f0', fontWeight: 500 }}>Sector *</td>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0' }}>
                  <select name="sector" required style={{ width: '100%', height: '40px', padding: '0 var(--spacing-3)', border: '1px solid #e2e8f0', borderRadius: 'var(--radius-md)', outline: 'none' }}>
                    <option value="Karnataka">Karnataka Govt</option>
                    <option value="Central">Central Govt</option>
                    <option value="Private">Private Sector</option>
                  </select>
                </td>
              </tr>
              <tr>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0', borderRight: '1px solid #e2e8f0', fontWeight: 500 }}>Job Type *</td>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0' }}>
                  <select name="job_type" required style={{ width: '100%', height: '40px', padding: '0 var(--spacing-3)', border: '1px solid #e2e8f0', borderRadius: 'var(--radius-md)', outline: 'none' }}>
                    <option value="Full Time">Full Time</option>
                    <option value="Part Time">Part Time</option>
                    <option value="Contract">Contract</option>
                    <option value="Internship">Internship</option>
                  </select>
                </td>
              </tr>
              <tr>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0', borderRight: '1px solid #e2e8f0', fontWeight: 500 }}>Total Posts</td>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0' }}>
                  <input type="number" name="posts" placeholder="e.g. 100" style={{ width: '100%', height: '40px', padding: '0 var(--spacing-3)', border: '1px solid #e2e8f0', borderRadius: 'var(--radius-md)' }} />
                </td>
              </tr>
              <tr>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0', borderRight: '1px solid #e2e8f0', fontWeight: 500 }}>Salary</td>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0' }}>
                  <input type="text" name="salary" placeholder="e.g. ₹35,000 - ₹50,000" style={{ width: '100%', height: '40px', padding: '0 var(--spacing-3)', border: '1px solid #e2e8f0', borderRadius: 'var(--radius-md)' }} />
                </td>
              </tr>
              <tr>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0', borderRight: '1px solid #e2e8f0', fontWeight: 500 }}>Locations (Optional)</td>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0' }}>
                  <input type="text" name="locations" placeholder="e.g. Bengaluru, Mysuru, Anywhere in Karnataka" style={{ width: '100%', height: '40px', padding: '0 var(--spacing-3)', border: '1px solid #e2e8f0', borderRadius: 'var(--radius-md)' }} />
                </td>
              </tr>
              <tr>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0', borderRight: '1px solid #e2e8f0', fontWeight: 500 }}>Application Last Date</td>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0' }}>
                  <input type="date" name="last_date" style={{ width: '100%', height: '40px', padding: '0 var(--spacing-3)', border: '1px solid #e2e8f0', borderRadius: 'var(--radius-md)' }} />
                </td>
              </tr>
              <tr>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0', borderRight: '1px solid #e2e8f0', fontWeight: 500 }}>Important Dates (Optional)</td>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0' }}>
                  <textarea name="important_dates" rows={4} placeholder={"Application Start Date: 13-07-2026\nLast Date to Apply: 10-08-2026\nExam Date: 20-09-2026"} style={{ width: '100%', padding: 'var(--spacing-3)', border: '1px solid #e2e8f0', borderRadius: 'var(--radius-md)', outline: 'none', resize: 'vertical' }} />
                </td>
              </tr>
              <tr>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0', borderRight: '1px solid #e2e8f0', fontWeight: 500 }}>Application Fee (Optional)</td>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0' }}>
                  <textarea name="application_fee" rows={4} placeholder={"General: ₹750\nSC/ST: ₹500\nPayment Mode: Online"} style={{ width: '100%', padding: 'var(--spacing-3)', border: '1px solid #e2e8f0', borderRadius: 'var(--radius-md)', outline: 'none', resize: 'vertical' }} />
                </td>
              </tr>
              <tr>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0', borderRight: '1px solid #e2e8f0', fontWeight: 500 }}>Age Limit (Optional)</td>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0' }}>
                  <textarea name="age_limit" rows={4} placeholder={"Minimum Age: 18 years\nMaximum Age: 33 years\nRelaxation: SC/ST 5 years"} style={{ width: '100%', padding: 'var(--spacing-3)', border: '1px solid #e2e8f0', borderRadius: 'var(--radius-md)', outline: 'none', resize: 'vertical' }} />
                </td>
              </tr>
              <tr>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0', borderRight: '1px solid #e2e8f0', fontWeight: 500 }}>Selection Process (Optional)</td>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0' }}>
                  <textarea name="selection_process" rows={4} placeholder={"Written Exam\nInterview\nDocument Verification"} style={{ width: '100%', padding: 'var(--spacing-3)', border: '1px solid #e2e8f0', borderRadius: 'var(--radius-md)', outline: 'none', resize: 'vertical' }} />
                </td>
              </tr>
              <tr>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0', borderRight: '1px solid #e2e8f0', fontWeight: 500 }}>Vacancy Details (Optional)</td>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0' }}>
                  <textarea name="vacancy_details" rows={4} placeholder={"KK Region: 1455 Posts\nRPC/NKK Region: 859 Posts"} style={{ width: '100%', padding: 'var(--spacing-3)', border: '1px solid #e2e8f0', borderRadius: 'var(--radius-md)', outline: 'none', resize: 'vertical' }} />
                </td>
              </tr>
              <tr>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0', borderRight: '1px solid #e2e8f0', fontWeight: 500 }}>Official Notification URL</td>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0' }}>
                  <input type="url" name="official_notification_url" style={{ width: '100%', height: '40px', padding: '0 var(--spacing-3)', border: '1px solid #e2e8f0', borderRadius: 'var(--radius-md)' }} />
                </td>
              </tr>
              <tr>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0', borderRight: '1px solid #e2e8f0', fontWeight: 500 }}>Official Website URL</td>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0' }}>
                  <input type="url" name="official_website" style={{ width: '100%', height: '40px', padding: '0 var(--spacing-3)', border: '1px solid #e2e8f0', borderRadius: 'var(--radius-md)' }} />
                </td>
              </tr>
              <tr>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0', borderRight: '1px solid #e2e8f0', fontWeight: 500 }}>Apply Online URL *</td>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0' }}>
                  <input type="url" name="apply_online_url" required style={{ width: '100%', height: '40px', padding: '0 var(--spacing-3)', border: '1px solid #e2e8f0', borderRadius: 'var(--radius-md)' }} />
                </td>
              </tr>
              <tr>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0', borderRight: '1px solid #e2e8f0', fontWeight: 500 }}>Description (Optional)</td>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0' }}>
                  <textarea name="description" rows={4} placeholder="Provide any additional details or requirements..." style={{ width: '100%', padding: 'var(--spacing-3)', border: '1px solid #e2e8f0', borderRadius: 'var(--radius-md)', outline: 'none', resize: 'vertical' }} />
                </td>
              </tr>
              <tr>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0', borderRight: '1px solid #e2e8f0', fontWeight: 500 }}>Qualifications (Optional)</td>
                <td style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid #e2e8f0' }}>
                  <input type="text" name="qualifications" placeholder="e.g. B.E Civil Engineering, Any Degree, 10th Pass" style={{ width: '100%', height: '40px', padding: '0 var(--spacing-3)', border: '1px solid #e2e8f0', borderRadius: 'var(--radius-md)' }} />
                </td>
              </tr>
              <tr>
                <td style={{ padding: 'var(--spacing-4)', borderRight: '1px solid #e2e8f0', fontWeight: 500 }}>Categories / Tags (Optional)</td>
                <td style={{ padding: 'var(--spacing-4)' }}>
                  <input type="text" name="categories" placeholder="e.g. Engineering Jobs, Karnataka Govt Jobs, Police" style={{ width: '100%', height: '40px', padding: '0 var(--spacing-3)', border: '1px solid #e2e8f0', borderRadius: 'var(--radius-md)' }} />
                </td>
              </tr>
            </tbody>
          </table>

          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)', paddingTop: 'var(--spacing-4)', borderTop: '1px solid var(--color-border)' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', fontWeight: 500 }}>
              <input type="checkbox" name="is_featured" />
              Featured Job
            </label>

            <div style={{ marginLeft: 'auto', display: 'flex', gap: 'var(--spacing-4)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Status:</label>
                <select name="status" style={{ height: '40px', padding: '0 var(--spacing-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', outline: 'none' }}>
                  <option value="Draft">Draft</option>
                  <option value="Published">Published</option>
                </select>
              </div>
              <Button type="submit" disabled={loading}>
                {loading ? 'Saving...' : 'Save Job'}
              </Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
