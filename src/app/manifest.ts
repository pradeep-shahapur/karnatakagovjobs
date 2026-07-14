import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'KarnatakaGovJobs',
    short_name: 'GovJobs',
    description: 'Trusted platform for Karnataka Government Jobs, Central Government Jobs, and Private Jobs.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FFFFFF',
    theme_color: '#D32F2F',
  };
}
