import { ogImage, ogSize } from '@/lib/og';

export const alt = 'Naman, backend and infrastructure engineer';
export const size = ogSize;
export const contentType = 'image/png';

export default function Image() {
  return ogImage({
    label: 'namanraj.dev',
    title: 'Backend & infrastructure engineer.',
    footer: 'Naman · merged in Antrea, Karmada, Cartography, OpenEverest',
  });
}
