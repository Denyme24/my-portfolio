export const site = {
  url: 'https://namanraj.dev',
  name: 'Naman',
  title: 'Naman - Backend & Infra',
  description:
    'Backend and infrastructure engineer. Merged contributions to Antrea, Karmada, Cartography and OpenEverest; LFX Mentee 2026 (CNCF). Go, Python, Kubernetes, Terraform.',
  repo: 'https://github.com/Denyme24/my-portfolio',
  githubUser: 'Denyme24',
  devtoUser: 'denyme24',
} as const;

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatDate(iso: string) {
  return dateFormat.format(new Date(iso));
}
