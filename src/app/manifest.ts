import { MetadataRoute } from 'next';
import { SITE_NAME } from '@/lib/siteConfig';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: 'Unleash Search',
    description: 'Digital intelligence, AI research, and search optimization publishing platform.',
    start_url: '/',
    display: 'standalone',
    background_color: '#101b32',
    theme_color: '#16a34a',
    icons: [
      {
        src: '/icon.png',
        sizes: '192x192',
        type: 'image/png',
      },
    ],
  };
}
