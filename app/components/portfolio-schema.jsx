import { personalData } from '@/utils/data/personal-data';
import { siteUrl, siteTitle, siteDescription } from '@/utils/seo';

export default function PortfolioSchema() {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person', '@id': `${siteUrl}/#person`,
        name: personalData.name, url: `${siteUrl}/`,
        image: `${siteUrl}${personalData.profile}`,
        jobTitle: 'Full Stack Developer', description: siteDescription,
        address: { '@type': 'PostalAddress', addressRegion: 'Bihar', addressCountry: 'IN' },
        sameAs: [personalData.github, personalData.linkedIn, personalData.leetcode],
        knowsAbout: ['Web development', 'React', 'Next.js', 'JavaScript', 'Node.js', 'SQL'],
      },
      {
        '@type': 'WebSite', '@id': `${siteUrl}/#website`,
        url: `${siteUrl}/`, name: 'Aman Kumar Portfolio',
        publisher: { '@id': `${siteUrl}/#person` }, inLanguage: 'en',
      },
      {
        '@type': 'ProfilePage', '@id': `${siteUrl}/#profile`,
        url: `${siteUrl}/`, name: siteTitle, description: siteDescription,
        mainEntity: { '@id': `${siteUrl}/#person` },
        isPartOf: { '@id': `${siteUrl}/#website` },
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
