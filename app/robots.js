import { siteUrl, isDeployPreview } from '@/utils/seo';

export default function robots() {
  if (isDeployPreview) return { rules: { userAgent: '*', disallow: '/' } };
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
