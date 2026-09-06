import Image from 'next/image';
import Link from 'next/link';

import { personalData } from '@/services/data';
import { AnimatedWrapper, IButton, SectionHeader } from '../shared';

const age = new Date().getFullYear() - personalData.birthYear;

const facts = [
  { label: 'Location', value: personalData.address },
  { label: 'Age', value: `${age}` },
  { label: 'Experience', value: '1+ years' },
  { label: 'Focus', value: 'Node.js / Spring Boot' },
  {
    label: 'Status',
    value: personalData.available ? 'Available' : 'Unavailable',
    accent: personalData.available,
  },
  {
    label: 'Contact',
    value: 'Say hello',
    href: '#contacts',
  },
];

const AboutSection = () => {
  const { firstName, lastName, cvViewUrl } = personalData;

  return (
    <section
      id="about"
      className="scroll-mt-14 border-t border-border py-20 md:py-28"
      aria-labelledby="about-heading">
      <SectionHeader
        headingId="about-heading"
        eyebrow="About"
        title="Nice to meet you."
      />

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
        <div className="flex flex-col gap-6 leading-relaxed text-muted-foreground">
          <AnimatedWrapper>
            <p className="text-pretty text-lg text-foreground">
              I&apos;m {firstName} {lastName}, a backend developer from{' '}
              {personalData.address}. I design and develop scalable, secure and
              high-performance server-side applications with JavaScript
              (Node.js) and Java (Spring Boot).
            </p>
          </AnimatedWrapper>
          <AnimatedWrapper delay={0.08}>
            <p className="text-pretty">
              I&apos;ve completed practical internships and shipped real-world
              backend projects that are deployed and used online. I care about
              API design, performance, and writing clean code that the next
              engineer can read &mdash; and I&apos;m always looking for teams
              where I can contribute to systems that need to scale.
            </p>
          </AnimatedWrapper>
          <AnimatedWrapper delay={0.16}>
            <blockquote className="border-l-2 border-brand pl-5 text-pretty italic text-foreground">
              &ldquo;Behind every beautiful UI, there&apos;s a backend quietly
              doing the heavy lifting.&rdquo;
            </blockquote>
          </AnimatedWrapper>
          <AnimatedWrapper delay={0.24}>
            <div className="pt-2">
              <IButton
                href={cvViewUrl}
                external
                text="View my CV"
                variant="outline"
              />
            </div>
          </AnimatedWrapper>
        </div>

        <AnimatedWrapper from="right" delay={0.1}>
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="relative aspect-4/3 border-b border-border bg-muted">
              <Image
                src="/images/about.webp"
                alt={`Portrait of ${firstName} ${lastName}`}
                fill
                sizes="(min-width: 1024px) 320px, 100vw"
                className="object-cover object-top"
              />
            </div>
            <dl className="divide-y divide-border font-mono text-sm">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-center justify-between gap-4 px-4 py-3">
                  <dt className="text-xs uppercase tracking-wider text-muted-foreground">
                    {fact.label}
                  </dt>
                  <dd className="truncate text-right">
                    {fact.href ? (
                      <Link
                        href={fact.href}
                        className="underline-offset-4 transition-colors hover:text-brand hover:underline">
                        {fact.value}
                      </Link>
                    ) : fact.accent ? (
                      <span className="inline-flex items-center gap-2 text-success">
                        <span
                          className="size-1.5 rounded-full bg-success"
                          aria-hidden="true"
                        />
                        {fact.value}
                      </span>
                    ) : (
                      fact.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </AnimatedWrapper>
      </div>
    </section>
  );
};

export default AboutSection;
