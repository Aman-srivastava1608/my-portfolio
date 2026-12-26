import { siteUrl, isDeployPreview } from '@/utils/seo';

export default function sitemap() {
  // Section anchors belong to the homepage, not separate pages.
  return isDeployPreview ? [] : [{ url: `${siteUrl}/` }];
}
