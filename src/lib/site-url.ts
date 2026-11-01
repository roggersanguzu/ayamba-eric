type DeploymentEnvironment = {
  [key: string]: string | undefined;
  NEXT_PUBLIC_SITE_URL?: string;
  VERCEL?: string;
  VERCEL_PROJECT_PRODUCTION_URL?: string;
  VERCEL_URL?: string;
};

/** Keep canonical metadata and discovery files on the actual deployed domain. */
export function resolveSiteUrl(environment: DeploymentEnvironment = process.env): string {
  const configured = environment.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    const url = new URL(configured);
    if (!['http:', 'https:'].includes(url.protocol)) throw new Error('NEXT_PUBLIC_SITE_URL must be an HTTP or HTTPS URL.');
    const local = ['localhost', '127.0.0.1', '[::1]', '0.0.0.0'].includes(url.hostname);
    if (environment.VERCEL !== '1' || !local) return url.origin;
  }
  const deploymentDomain = environment.VERCEL_PROJECT_PRODUCTION_URL || environment.VERCEL_URL;
  if (deploymentDomain) {
    const url = new URL(deploymentDomain.startsWith('https://') ? deploymentDomain : `https://${deploymentDomain}`);
    return url.origin;
  }
  return 'http://localhost:3000';
}

export const siteUrl = resolveSiteUrl();
