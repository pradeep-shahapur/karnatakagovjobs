-- Add optional detail fields to the jobs table
ALTER TABLE public.jobs
ADD COLUMN IF NOT EXISTS important_dates TEXT,
ADD COLUMN IF NOT EXISTS application_fee TEXT,
ADD COLUMN IF NOT EXISTS age_limit TEXT,
ADD COLUMN IF NOT EXISTS selection_process TEXT,
ADD COLUMN IF NOT EXISTS vacancy_details TEXT;
