import { AnimatedWrapper, IButton, SectionHeader } from '../shared';
import { projects } from '@/services/data';
import Image from 'next/image';
import Link from 'next/link';

/**
 * Projects section - Showcase of developer's work
 * Displays project cards with descriptions, live links, and source code
 */
const ProjectsSection = () => {
  return (
    <section id="projects" className="!min-h-fit w-full max-w-screen">
      <SectionHeader 
        label="projects"
        title="my projects"
        className="mb-12"
      />
      <div className="flex flex-col gap-8 ">
        {projects.map((project, idx) => (
          <AnimatedWrapper key={project.id} from="right" delay={0.1 * idx}>
            <div className="flex flex-wrap flex-col-reverse lg:flex-row items-center justify-center gap-8">
              <div className="flex-1 flex flex-col gap-4">
                <p className="font-semibold uppercase text-xl">
                  {project.title}
                </p>
                <p className="text-sm text-muted-foreground">
                  {project.description}
                </p>
                <div className="flex gap-2 max-[420px]:justify-around items-center max-[399px]:flex-col">
                  <Link href={project.demoLink} target="_blank">
                    <IButton text="view project" />
                  </Link>
                  <Link href={project.githubLink} target="_blank" >
                    <IButton text="Source Code" />
                  </Link>
                </div>
              </div>
              <Image
                src={project.image}
                alt={`${project.title} - Project screenshot`}
                width={400}
                height={400}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 400px"
                className="w-full max-w-sm h-auto rounded-2xl border border-black"
              />
            </div>
          </AnimatedWrapper>
        ))}
      </div>
      <div className="flex items-start justify-center mt-10 lg:mt-16">
        <Link href="https://github.com/abdessamademoussaif" target="_blank">
          <IButton text="all projects" />
        </Link>
      </div>
    </section>
  );
};

export default ProjectsSection;
