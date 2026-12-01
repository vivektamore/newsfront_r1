import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'NewsFront — Digital Intelligence',
    short_name: 'NewsFront',
    description: 'Empirical publishing and market intelligence platform.',
    start_url: '/',
    display: 'standalone',
    background_color: '#101b32',
    theme_color: '#2563eb',
    icons: [
      {
        src: '/icon.png',
        sizes: '192x192',
        type: 'image/png',
      },
    ],
  };
}
