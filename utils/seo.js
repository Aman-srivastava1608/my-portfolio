// Keep production URLs consistent, including in Netlify deploy previews.
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || 'https://checkmy-portfolio.netlify.app/'
).origin;
export const siteTitle = 'Hire a Web Developer | Aman Kumar, India';
export const siteDescription = 'Hire Aman Kumar, a web developer in Bihar, India, to build a professional business website or custom web application. Website development, redesigns and updates.';
export const isDeployPreview = ['deploy-preview', 'branch-deploy'].includes(process.env.CONTEXT);
