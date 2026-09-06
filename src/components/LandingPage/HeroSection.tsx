import Image from 'next/image';

import { AnimatedWrapper, IButton } from '../shared';
import { personalData } from '@/services/data';

const stack = ['Node.js', 'Spring Boot', 'PostgreSQL', 'MongoDB', 'Docker'];

const HeroSection = () => {
  const { firstName, lastName, address } = personalData;
  const country = address.split(',').pop()?.trim() ?? address;

  return (
    <section
      id="home"
      className="flex min-h-[calc(100svh-3.5rem)] scroll-mt-14 flex-col justify-center py-16 lg:min-h-svh lg:py-24"
      aria-labelledby="hero-heading">
      <div className="grid items-center gap-14 lg:grid-cols-[1fr_minmax(0,22rem)] lg:gap-16 xl:grid-cols-[1fr_minmax(0,24rem)]">
        <div className="flex flex-col gap-8">
          <AnimatedWrapper>
            <p className="font-mono text-xs text-muted-foreground sm:text-sm">
              <span className="text-brand" aria-hidden="true">
                $
              </span>{' '}
              whoami
              <span className="text-foreground">
                {' '}
                &rarr; backend developer, {country.toLowerCase()}
              </span>
            </p>
          </AnimatedWrapper>

          <AnimatedWrapper delay={0.08}>
            <h1
              id="hero-heading"
              className="text-balance text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl xl:text-[3.5rem]">
              Hi, I&apos;m{' '}
              <span className="text-gradient">
                {firstName} {lastName}
              </span>
              . I build the systems behind the interface.
            </h1>
          </AnimatedWrapper>

          <AnimatedWrapper delay={0.16}>
            <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Scalable APIs, secure authentication and well-designed databases
              with Node.js and Spring Boot &mdash; built to stay fast and
              maintainable long after launch.
            </p>
          </AnimatedWrapper>

          <AnimatedWrapper delay={0.24}>
            <div className="flex flex-wrap gap-3">
              <IButton href="#contacts" text="Talk with me" />
              <IButton href="#projects" text="View projects" variant="outline" />
            </div>
          </AnimatedWrapper>

          <AnimatedWrapper delay={0.32}>
            <ul
              className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-muted-foreground"
              aria-label="Core stack">
              {stack.map((item, i) => (
                <li key={item} className="flex items-center gap-4">
                  {i > 0 && (
                    <span className="text-border" aria-hidden="true">
                      /
                    </span>
                  )}
                  {item}
                </li>
              ))}
            </ul>
          </AnimatedWrapper>
        </div>

        <AnimatedWrapper
          delay={0.2}
          from="right"
          className="relative mx-auto w-full max-w-sm pb-12 sm:pl-12 lg:max-w-none">
          <div className="relative aspect-4/5 overflow-hidden rounded-2xl border border-border bg-card">
            <Image
              src="/images/hero.webp"
              alt={`${firstName} ${lastName}, backend developer based in ${country}`}
              fill
              priority
              sizes="(min-width: 1024px) 380px, (min-width: 640px) 384px, 90vw"
              className="object-cover object-top"
            />
          </div>

          <div
            className="absolute bottom-0 left-0 w-[min(100%,16.5rem)] rounded-xl border border-border bg-card/95 p-4 font-mono text-[11px] shadow-lg backdrop-blur"
            aria-hidden="true">
            <div className="mb-3 flex items-center gap-2 border-b border-border pb-2.5 text-muted-foreground">
              <span className="font-medium text-success">200</span>
              <span>GET /api/me</span>
            </div>
            <pre className="leading-relaxed text-foreground">
              <span className="text-muted-foreground">{'{'}</span>
              {'\n  '}
              <span className="text-muted-foreground">&quot;role&quot;:</span>{' '}
              &quot;backend_developer&quot;,
              {'\n  '}
              <span className="text-muted-foreground">&quot;stack&quot;:</span>{' '}
              [&quot;node&quot;, &quot;spring&quot;],
              {'\n  '}
              <span className="text-muted-foreground">&quot;location&quot;:</span>{' '}
              &quot;{country}&quot;,
              {'\n  '}
              <span className="text-muted-foreground">&quot;available&quot;:</span>{' '}
              <span className="text-success">true</span>
              {'\n'}
              <span className="text-muted-foreground">{'}'}</span>
            </pre>
          </div>
        </AnimatedWrapper>
      </div>
    </section>
  );
};

export default HeroSection;
