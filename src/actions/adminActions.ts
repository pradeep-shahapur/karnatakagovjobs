'use server';

import { createClient } from '@/lib/supabase/server';
import { JobFormSchema, JobFormValues } from '@/lib/validators';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function publishJob(data: JobFormValues) {
  const supabase = await createClient();
  
  // Verify admin access
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    throw new Error('Unauthorized');
  }

  // Validate data
  const validated = JobFormSchema.safeParse(data);
  if (!validated.success) {
    return { success: false, errors: validated.error.flatten().fieldErrors };
  }

  const values = validated.data;

  // Generate slug
  const titleSlug = values.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  const timestamp = new Date().getTime().toString().slice(-4);
  const slug = `${titleSlug}-${timestamp}`;

  // Insert Job
  const { data: job, error: jobError } = await supabase
    .from('jobs')
    .insert({
      title: values.title,
      slug: slug,
      department: values.department,
      sector: values.sector,
      job_type: values.job_type,
      posts: values.posts,
      salary: values.salary,
      locations: values.locations,
      qualifications: values.qualifications,
      categories: values.categories,
      last_date: values.last_date,
      official_notification_url: values.official_notification_url,
      official_website: values.official_website,
      apply_online_url: values.apply_online_url,
      description: values.description,
      important_dates: values.important_dates,
      application_fee: values.application_fee,
      age_limit: values.age_limit,
      selection_process: values.selection_process,
      vacancy_details: values.vacancy_details,
      is_featured: values.is_featured,
      status: values.status,
      published_at: values.status === 'Published' ? new Date().toISOString() : null,
      created_by: user.id,
      seo_title: `${values.title} - Apply Online`,
      seo_description: `Apply for ${values.title} (${values.posts || 'Various'} Posts). Check eligibility, salary, and last date to apply.`
    })
    .select()
    .single();

  if (jobError) {
    console.error("Job Insert Error:", jobError);
    return { success: false, error: `Failed to create job: ${jobError.message}` };
  }

  // Invalidate Cache for all related paths
  if (values.status === 'Published') {
    revalidatePath('/');
    revalidatePath('/karnataka-government-jobs');
    revalidatePath('/central-government-jobs');
    revalidatePath('/private-jobs');
    revalidatePath('/search');
    // Also revalidate dynamic routes conceptually (in app router revalidatePath('/', 'layout') is powerful)
    revalidatePath('/', 'layout');
  }

  redirect('/admin/dashboard');
}

