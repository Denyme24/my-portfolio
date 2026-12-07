export type Recognition = {
  title: string;
  detail: string;
  meta: string;
  href?: string;
  linkLabel?: string;
  image?: { src: string; alt: string };
};

export const recognition: Recognition[] = [
  {
    title: "1st place, FantomCode'25",
    meta: 'National hackathon · 80+ teams',
    detail:
      'Won with an AI-powered sustainability platform that classifies waste items and recommends how to dispose of them.',
    href: 'https://dev.to/denyme24/we-came-we-coded-we-cleaned-the-planet-and-won-4ich',
    linkLabel: 'Write-up',
    image: {
      src: '/recognition/fantomcode.webp',
      alt: "Naman's team receiving the first prize at FantomCode'25",
    },
  },
  {
    title: 'Ranked 1st of 40 interns',
    meta: 'Open Healthcare Network · 2025',
    detail:
      'Top of the contributor leaderboard across all categories for open-source work on the CARE healthcare platform.',
    image: {
      src: '/recognition/ohc-leaderboard.webp',
      alt: 'Open Healthcare Network intern leaderboard showing Naman in first place',
    },
  },
  {
    title: 'Patent published, co-inventor',
    meta: 'The Patent Office Journal No. 46/2025 · 14 Nov 2025',
    detail:
      '"Sustainability Analysis Method and System for Item Classification and Disposal Recommendations": image-based classification of items as reusable, recyclable, resalable or compostable, with carbon-footprint estimates.',
    href: '/patent.pdf',
    linkLabel: 'Publication (PDF)',
  },
  {
    title: 'Dev.to Kubernetes badge',
    meta: 'Top weekly #kubernetes author',
    detail:
      'Awarded for "Learning Istio the Hard Way", a walkthrough of the service mesh lab behind the 3RVision Platform.',
    href: 'https://dev.to/denyme24/learning-istio-the-hard-way-a-real-service-mesh-lab-with-canary-mtls-and-tracing-m82',
    linkLabel: 'Read the post',
  },
];
