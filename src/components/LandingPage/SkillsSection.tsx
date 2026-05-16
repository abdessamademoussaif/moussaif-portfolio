import { skills } from '@/services/data';
import { AnimatedWrapper, SectionHeader } from '../shared';
import Image from 'next/image';

/**
 * Skills section - Display of technical expertise
 * Shows logos and names of technologies mastered
 */
const SkillsSection = () => {
  return (
    <section className="!min-h-fit bg-gradient text-primary-foreground pb-12 lg:pb-16 w-full max-w-screen">
      <SectionHeader 
        label="skills"
        title="my skills"
        className="mb-12"
      />
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-6 justify-center">
        {skills.map((skill) => (
          <AnimatedWrapper key={skill.id} delay={0.05 * skill.id} from="left">
            <div className="flex flex-col items-center justify-center gap-4 p-5 rounded-2xl text-primary relative skill-card after:bg-primary/25 before:shadow-md overflow-hidden transition-all duration-300">
              <Image
                src={skill.imgSrc}
                alt={`${skill.name} skill logo`}
                width={80}
                height={80}
                sizes="(max-width: 640px) 60px, (max-width: 1024px) 70px, 80px"
                className={`w-16 sm:w-20 h-auto object-contain ${
                  skill.name === 'Next.js'
                    ? 'dark:bg-primary dark:rounded-full'
                    : skill.name === 'GitHub'
                    ? 'dark:bg-primary dark:rounded-full dark:p-1'
                    : skill.name === 'Express'
                    ? 'dark:bg-primary dark:rounded-2xl dark:p-1'
                    : ''
                }`}
              />
              <span className="font-semibold uppercase text-base">
                {skill.name}
              </span>
            </div>
          </AnimatedWrapper>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
