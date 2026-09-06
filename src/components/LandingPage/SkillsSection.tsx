import Image from 'next/image';

import { skillCategories, skills } from '@/services/data';
import { cn } from '@/lib/utils';
import { AnimatedWrapper, SectionHeader } from '../shared';

const SkillsSection = () => {
  return (
    <section
      id="skills"
      className="scroll-mt-14 border-t border-border py-20 md:py-28"
      aria-labelledby="skills-heading">
      <SectionHeader
        headingId="skills-heading"
        eyebrow="Skills"
        title="Tools I work with."
        description="The languages, frameworks and tooling I reach for when building and shipping backend systems."
      />

      <div className="mt-12 flex flex-col divide-y divide-border">
        {skillCategories.map((category, i) => {
          const items = skills.filter((s) => s.category === category);
          if (items.length === 0) return null;
          return (
            <AnimatedWrapper
              key={category}
              delay={i * 0.06}
              className="grid gap-4 py-6 first:pt-0 last:pb-0 md:grid-cols-[10rem_1fr]">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground md:pt-3">
                {category}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <li
                    key={skill.id}
                    className="flex items-center gap-2.5 rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium transition-colors hover:border-muted-foreground/50">
                    <Image
                      src={skill.imgSrc}
                      alt=""
                      width={20}
                      height={20}
                      className={cn(
                        'size-5 object-contain',
                        skill.invertOnDark && 'dark:invert'
                      )}
                    />
                    {skill.name}
                  </li>
                ))}
              </ul>
            </AnimatedWrapper>
          );
        })}
      </div>
    </section>
  );
};

export default SkillsSection;
