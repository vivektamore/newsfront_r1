export const SITE_NAME = 'Unleash Search Optimization';
export const SITE_TAGLINE = 'Digital Intelligence, AI Research & Search Optimization';

/**
 * Canonical public site configuration.
 * Set NEXT_PUBLIC_SITE_URL (e.g. https://unleashsearchoptimization.com) in production environment variables.
 */
export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.NEXT_PUBLIC_APP_URL ||
    process.env.SITE_URL ||
    'https://unleashsearchoptimization.com';

  return raw.trim().replace(/\/+$/, '');
}

export function getSiteHost(): string {
  try {
    return new URL(getSiteUrl()).host;
  } catch {
    return 'unleashsearchoptimization.com';
  }
}

export function absoluteUrl(pathname: string): string {
  const base = getSiteUrl();
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${base}${cleanPath}`;
}
