import { MetadataRoute } from 'next';
import { createClient } from '@supabase/supabase-js';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://karnatakagovjobs.com';
  
  // Static Routes
  const routes = [
    '',
    '/karnataka-government-jobs',
    '/central-government-jobs',
    '/private-jobs',
    '/search',
    '/privacy-policy',
    '/terms-of-service',
    '/disclaimer',
    '/about',
    '/contact',
    '/accessibility',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const { data: jobs } = await supabase
      .from('jobs')
      .select('slug, published_at')
      .eq('status', 'Published');

    if (jobs) {
      const jobRoutes = jobs.map((job) => ({
        url: `${baseUrl}/jobs/${job.slug}`,
        lastModified: job.published_at || new Date().toISOString(),
        changeFrequency: 'weekly' as const,
        priority: 0.9,
      }));
      
      return [...routes, ...jobRoutes];
    }
  } catch (err) {
    console.error('Error generating sitemap for jobs:', err);
  }

  return routes;
}
