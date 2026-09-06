import {
  Database,
  Layers,
  Route,
  Server,
  ShieldCheck,
  Users,
  type LucideIcon,
} from 'lucide-react';

import { AnimatedWrapper, SectionHeader } from '../../shared';

interface Service {
  title: string;
  content: string;
  icon: LucideIcon;
}

const services: Service[] = [
  {
    title: 'Backend Development',
    icon: Server,
    content:
      'Secure, scalable server-side systems with Node.js (Express) and Java (Spring Boot): clean architecture, maintainable code and reliable business logic.',
  },
  {
    title: 'REST API Design',
    icon: Route,
    content:
      'Well-structured APIs with validation, versioning and clear documentation, so front ends and services exchange data efficiently and safely.',
  },
  {
    title: 'Database Design',
    icon: Database,
    content:
      'Schema design, query optimization, indexing and migrations across MongoDB, MySQL and PostgreSQL for storage that scales with the product.',
  },
  {
    title: 'Authentication & Security',
    icon: ShieldCheck,
    content:
      'JWT, OAuth2, Spring Security and Passport.js with hashing, role-based access control and input validation to keep applications protected.',
  },
  {
    title: 'Clean Architecture',
    icon: Layers,
    content:
      'Modular structures with controllers, services, repositories and middleware, making features simple to extend and systems easy to maintain.',
  },
  {
    title: 'Team Collaboration',
    icon: Users,
    content:
      'API documentation, code reviews and smooth integration with front-end developers, designers and stakeholders across the delivery cycle.',
  },
];

const ServicesSection = () => {
  return (
    <section
      id="services"
      className="scroll-mt-14 border-t border-border py-20 md:py-28"
      aria-labelledby="services-heading">
      <SectionHeader
        headingId="services-heading"
        eyebrow="Services"
        title="What I can do for you."
        description="From a first API endpoint to a production-ready system, these are the areas where I do my best work."
      />

      <ul className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <li key={service.title} className="bg-card">
            <AnimatedWrapper
              delay={i * 0.06}
              className="flex h-full flex-col gap-4 p-6 transition-colors hover:bg-accent/60">
              <service.icon
                className="size-5 text-brand"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <h3 className="text-lg font-semibold tracking-tight">
                {service.title}
              </h3>
              <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                {service.content}
              </p>
            </AnimatedWrapper>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ServicesSection;
