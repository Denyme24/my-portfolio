import { profile } from '@/content/profile';
import { site } from '@/lib/site';

export default function PersonSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.fullName,
    url: site.url,
    jobTitle: profile.role,
    worksFor: { '@type': 'Organization', name: 'NeoSapien' },
    email: `mailto:${profile.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bengaluru',
      addressCountry: 'IN',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: profile.education.school,
    },
    sameAs: [profile.links.linkedin, profile.links.github, profile.links.devto],
    knowsAbout: [
      'Kubernetes',
      'Go',
      'Python',
      'Terraform',
      'Istio',
      'Backend engineering',
      'DevOps',
      'Observability',
      'Open source',
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
