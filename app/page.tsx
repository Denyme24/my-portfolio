import Link from 'next/link';
import { ArrowRight, FileText, Github, Mail } from 'lucide-react';

import { Emph } from '@/components/emph';
import { ExperienceList } from '@/components/experience-list';
import { OssTable } from '@/components/oss-table';
import { PostList } from '@/components/post-list';
import { RecognitionList } from '@/components/recognition-list';
import { Section } from '@/components/section';
import { CircledNumber, Squiggle, Star } from '@/components/sketch/doodles';
import { Sketch } from '@/components/sketch/sketch';
import { Button } from '@/components/ui/button';
import { WorkCard } from '@/components/work-card';
import { experience } from '@/content/experience';
import { profile } from '@/content/profile';
import { caseStudies } from '@/content/projects';
import { recognition } from '@/content/recognition';
import { getOssData, summarise } from '@/lib/github';
import { getPosts } from '@/lib/posts';
import { cn } from '@/lib/utils';

export const revalidate = 86400;

export default async function Home() {
  const [oss, posts] = await Promise.all([getOssData(), getPosts()]);
  const projects = summarise(oss.prs);
  const cncfProjects = projects.filter(
    (project) => project.cncf && project.merged > 0,
  ).length;

  // The DNS post was the first one, so it leads. The LFX playground post is
  // already linked from its case study and stays in the full list.
  const isDnsPost = (url: string) => url.includes('dns-explained');
  const featuredPosts = [
    ...posts.filter((post) => isDnsPost(post.url)),
    ...posts.filter(
      (post) =>
        !isDnsPost(post.url) &&
        !post.url.includes('building-a-live-ui-schema-playground'),
    ),
  ].slice(0, 4);

  const stats = [
    { value: String(cncfProjects), label: 'CNCF projects contributed to' },
    { value: 'LFX ’26', label: 'mentee, CNCF OpenEverest' },
    { value: '1st / 80+', label: "teams, FantomCode'25" },
  ];

  const statTones = ['tone-sun', 'tone-mint', 'tone-sky'];
  const statTilts = ['-1.2deg', '0.8deg', '-0.6deg'];

  return (
    <>
      <div>
        <div className="container-page relative pb-6 pt-14 sm:pb-8 sm:pt-20">
          <div>
            <p className="flex items-center gap-3 font-script text-[1.75rem] font-semibold leading-none text-muted">
              {profile.name}
              <Squiggle className="text-sun" />
            </p>

            <h1 className="mt-6 text-[2.5rem] font-extrabold leading-[1.12] sm:text-6xl sm:leading-[1.1] lg:text-[4.3rem]">
              <Emph
                text="Backend & *infrastructure* engineer."
                mark="circle"
                tone="sun"
                boil="always"
              />
            </h1>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild>
                <Link href="/resume">
                  <FileText className="h-4 w-4" aria-hidden />
                  resume
                </Link>
              </Button>
              <Button asChild variant="outline">
                <a href={profile.links.github}>
                  <Github className="h-4 w-4" aria-hidden />
                  github
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href={`mailto:${profile.email}`}>
                  <Mail className="h-4 w-4" aria-hidden />
                  email
                </a>
              </Button>
            </div>
          </div>

          <div className="mt-16">
            <dl className="grid gap-x-5 gap-y-6 sm:grid-cols-3 lg:max-w-4xl">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={cn(
                    'sk-hover relative flex flex-col px-5 py-5 transition-transform duration-300 [transform:rotate(var(--tilt))] hover:[transform:rotate(0deg)_scale(1.03)]',
                    statTones[index],
                  )}
                  style={{ '--tilt': statTilts[index] } as React.CSSProperties}
                >
                  <Sketch boil="hover" color="rgb(var(--tone))" weight={1.7} />
                  <dt className="order-2 mt-1.5 text-sm leading-5 text-muted">
                    {stat.label}
                  </dt>
                  <dd className="font-hand text-[1.7rem] font-extrabold leading-none text-tone sm:text-[2.4rem]">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <Section
        id="open-source"
        index="01"
        label="open source"
        title="Merged *upstream*, in projects other people run in production."
        intro="Mostly bug fixes in Go: controllers, flow exporters, validation. Pulled from GitHub; team and personal repositories are left out."
        more={{ label: 'all contributions', href: '/open-source' }}
      >
        <OssTable projects={projects} />
      </Section>

      <Section
        id="work"
        tone="coral"
        index="02"
        label="selected work"
        title="Four things I built, with the *decisions* behind them."
        more={{ label: 'all work', href: '/work' }}
      >
        <div className="grid gap-4 md:grid-cols-2">
          {caseStudies.map((study) => (
            <WorkCard key={study.slug} study={study} />
          ))}
        </div>
      </Section>

      <Section
        id="experience"
        tone="mint"
        index="03"
        label="experience"
        title="Where I have *worked*."
        more={{ label: 'full resume', href: '/resume' }}
      >
        <ExperienceList items={experience} />
      </Section>

      <Section
        id="writing"
        tone="sky"
        index="04"
        label="writing"
        title="I write up what I *build*."
        intro="Author on the official OpenEverest blog, and top weekly #kubernetes author on Dev.to."
        more={{ label: 'all writing', href: '/writing' }}
      >
        <PostList posts={featuredPosts} />
      </Section>

      <Section
        id="recognition"
        tone="grape"
        index="05"
        label="recognition"
        title="Awards, a *patent* and a leaderboard."
      >
        <RecognitionList items={recognition} />
      </Section>

      <section
        id="contact"
        aria-labelledby="contact-title"
        className="container-page py-14 sm:py-20"
      >
        <div className="card p-8 sm:p-12">
          <Sketch color="rgb(var(--sun))" weight={1.8} />
          <Star className="absolute right-8 top-8 hidden text-sun sm:block" />
          <Squiggle className="absolute bottom-9 right-10 hidden text-coral sm:block" />
          <p className="flex items-center gap-3">
            <CircledNumber value="06" />
            <span className="label !text-tone">contact</span>
          </p>
          <h2
            id="contact-title"
            className="mt-5 max-w-2xl text-[1.75rem] font-bold leading-[1.25] sm:text-[2.35rem]"
          >
            <Emph
              text="Want to talk about backend or *infrastructure* work?"
              mark="highlight"
            />
          </h2>
          <p className="mt-4 max-w-xl leading-7 text-muted">
            Email is the fastest way to reach me.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild>
              <a href={`mailto:${profile.email}`}>
                <Mail className="h-4 w-4" aria-hidden />
                {profile.email}
              </a>
            </Button>
            <Button asChild variant="outline">
              <Link href="/contact">
                send a message
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
