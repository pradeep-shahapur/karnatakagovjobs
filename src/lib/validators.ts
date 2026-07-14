import { z } from 'zod';

export const JobFormSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").max(255),
  department: z.string().min(2, "Department name is required").max(255),
  sector: z.enum(['Karnataka', 'Central', 'Private']),
  job_type: z.enum(['Full Time', 'Part Time', 'Contract', 'Internship']),
  posts: z.number().int().positive().nullable(),
  salary: z.string().max(255).nullable(),
  locations: z.array(z.string()).default([]),
  last_date: z.string().nullable(),
  official_notification_url: z.string().url("Must be a valid URL").optional().or(z.literal('')),
  official_website: z.string().url("Must be a valid URL").nullable().optional().or(z.literal('')),
  apply_online_url: z.string().url("Must be a valid URL"),
  description: z.string().optional(),
  important_dates: z.string().optional(),
  application_fee: z.string().optional(),
  age_limit: z.string().optional(),
  selection_process: z.string().optional(),
  vacancy_details: z.string().optional(),
  is_featured: z.boolean().default(false),
  status: z.enum(['Draft', 'Published']).default('Draft'),
  qualifications: z.array(z.string()).default([]),
  categories: z.array(z.string()).default([])
});

export type JobFormValues = z.infer<typeof JobFormSchema>;
