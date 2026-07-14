-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ORGANIZATIONS (Removed in favor of department text field)

-- JOBS
CREATE TABLE jobs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    department VARCHAR(255) NOT NULL,
    sector VARCHAR(50) NOT NULL CHECK (sector IN ('Karnataka', 'Central', 'Private')),
    job_type VARCHAR(50) NOT NULL CHECK (job_type IN ('Full Time', 'Part Time', 'Contract', 'Internship')),
    posts INTEGER,
    salary VARCHAR(255),
    locations JSONB DEFAULT '[]'::jsonb NOT NULL,
    qualifications JSONB DEFAULT '[]'::jsonb NOT NULL,
    categories JSONB DEFAULT '[]'::jsonb NOT NULL,
    last_date DATE,
    official_notification_url TEXT,
    official_website TEXT,
    apply_online_url TEXT,
    description TEXT,
    is_featured BOOLEAN DEFAULT FALSE,
    status VARCHAR(50) NOT NULL DEFAULT 'Draft' CHECK (status IN ('Draft', 'Published')),
    published_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    seo_title VARCHAR(255),
    seo_description TEXT
);

-- INDEXES
CREATE INDEX idx_jobs_status ON jobs(status);
CREATE INDEX idx_jobs_published_at ON jobs(published_at DESC);
CREATE INDEX idx_jobs_slug ON jobs(slug);

-- RLS POLICIES
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;

-- Public can only read PUBLISHED jobs
CREATE POLICY "Public read published jobs" ON jobs FOR SELECT USING (status = 'Published');

-- Admin can manage everything
CREATE POLICY "Admin manage jobs" ON jobs USING (auth.role() = 'authenticated');
