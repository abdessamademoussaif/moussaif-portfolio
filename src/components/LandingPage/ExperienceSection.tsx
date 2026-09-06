import { experiences, personalData } from '@/services/data';
import { AnimatedWrapper, IButton, SectionHeader } from '../shared';

const ExperienceSection = () => {
  return (
    <section
      id="experience"
      className="scroll-mt-14 border-t border-border py-20 md:py-28"
      aria-labelledby="experience-heading">
      <div className="grid gap-12 lg:grid-cols-[20rem_1fr] lg:gap-16">
        <div className="flex flex-col gap-8 lg:sticky lg:top-24 lg:self-start">
          <SectionHeader
            headingId="experience-heading"
            eyebrow="Experience"
            title="Where I've worked."
            description="Internships and freelance work where I shipped real backend systems to production."
          />
          <AnimatedWrapper delay={0.1}>
            <IButton
              href={personalData.cvDownloadUrl}
              external
              text="Download CV"
              variant="outline"
            />
          </AnimatedWrapper>
        </div>

        <ol className="relative ml-1.5 border-l border-border">
          {experiences.map((ex, i) => (
            <li key={ex.title + ex.company} className="relative pb-12 pl-8 last:pb-0">
              <span
                className="bg-gradient absolute -left-[5px] top-2 size-[9px] rounded-full ring-4 ring-background"
                aria-hidden="true"
              />
              <AnimatedWrapper delay={i * 0.1}>
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {ex.date}
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight">
                  {ex.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {ex.company} &middot; {ex.type}
                </p>
                <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
                  {ex.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
                  {ex.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md border border-border bg-card px-2 py-1 font-mono text-[11px] text-muted-foreground">
                      {tag}
                    </li>
                  ))}
                </ul>
              </AnimatedWrapper>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ExperienceSection;
