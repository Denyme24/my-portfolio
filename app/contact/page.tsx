import type { Metadata } from 'next';
import { Github, Linkedin, Mail } from 'lucide-react';

import { Sketch } from '@/components/sketch/sketch';
import { ContactForm } from '@/components/contact-form';
import { PageHeader } from '@/components/page-header';
import { profile } from '@/content/profile';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Email Naman or send a message.',
  alternates: { canonical: '/contact' },
};

const channels = [
  {
    label: 'email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
  {
    label: 'github',
    value: 'Denyme24',
    href: profile.links.github,
    icon: Github,
  },
  {
    label: 'linkedin',
    value: 'namanraj24',
    href: profile.links.linkedin,
    icon: Linkedin,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        label="contact"
        tone="mint"
        title="Get in *touch*."
        intro="Email is the fastest way to reach me. The form goes to the same inbox."
      />
      <div className="container-page tone-mint grid gap-12 py-12 lg:grid-cols-[18rem_minmax(0,36rem)]">
        <ul className="space-y-4">
          {channels.map((channel) => (
            <li key={channel.label}>
              <a
                href={channel.href}
                className="card card-hover sk-hover group flex items-center gap-3 p-4"
              >
                <Sketch boil="hover" color="rgb(var(--fg) / 0.8)" />
                <channel.icon className="h-5 w-5 text-tone" aria-hidden />
                <span>
                  <span className="label block">{channel.label}</span>
                  <span className="mt-1 block font-hand text-[0.95rem] group-hover:text-tone">
                    {channel.value}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <ContactForm email={profile.email} />
      </div>
    </>
  );
}
