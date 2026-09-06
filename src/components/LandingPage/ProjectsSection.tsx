import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Github } from 'lucide-react';

import { personalData, projects } from '@/services/data';
import { AnimatedWrapper, IButton, SectionHeader } from '../shared';

const ProjectsSection = () => {
  return (
    <section
      id="projects"
      className="scroll-mt-14 border-t border-border py-20 md:py-28"
      aria-labelledby="projects-heading">
      <SectionHeader
        headingId="projects-heading"
        eyebrow="Projects"
        title="Selected work."
        description="Full-stack products where I owned the backend: APIs, auth, data models and deployment."
      />

      <ul className="mt-12 grid gap-6 lg:grid-cols-2">
        {projects.map((project, i) => (
          <li key={project.id}>
            <AnimatedWrapper delay={i * 0.1} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-muted-foreground/50">
                <Link
                  href={project.demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open live demo of ${project.title}`}
                  className="relative block aspect-16/10 overflow-hidden border-b border-border bg-muted">
                  <Image
                    src={project.image}
                    alt={`Screenshot of ${project.title}`}
                    fill
                    sizes="(min-width: 1024px) 480px, 100vw"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </Link>

                <div className="flex flex-1 flex-col gap-4 p-6">
                  <h3 className="text-lg font-semibold tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md bg-muted px-2 py-1 font-mono text-[11px] text-muted-foreground">
                        {tech}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm font-medium">
                    <Link
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-brand">
                      Live demo
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground">
                      <Github className="size-4" aria-hidden="true" />
                      Source code
                    </Link>
                  </div>
                </div>
              </article>
            </AnimatedWrapper>
          </li>
        ))}
      </ul>

      <AnimatedWrapper className="mt-10">
        <IButton
          href={personalData.githubUrl}
          external
          text="All projects on GitHub"
          variant="outline"
        />
      </AnimatedWrapper>
    </section>
  );
};

export default ProjectsSection;
