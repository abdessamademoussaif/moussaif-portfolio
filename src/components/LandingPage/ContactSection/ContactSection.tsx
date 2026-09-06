import Link from 'next/link';
import { Mail, MapPin, MessageCircle } from 'lucide-react';

import { personalData } from '@/services/data';
import { AnimatedWrapper, SectionHeader, SocialLinks } from '../../shared';
import ContactForm from './ContactForm';

const channels = [
  {
    label: 'Email',
    value: personalData.email,
    href: `mailto:${personalData.email}`,
    icon: Mail,
  },
  {
    label: 'WhatsApp',
    value: personalData.phone,
    href: `https://wa.me/${personalData.phone.replace('+', '')}`,
    icon: MessageCircle,
    external: true,
  },
  {
    label: 'Based in',
    value: personalData.address,
    icon: MapPin,
  },
];

const ContactSection = () => {
  return (
    <section
      id="contacts"
      className="scroll-mt-14 border-t border-border py-20 md:py-28"
      aria-labelledby="contacts-heading">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div className="flex flex-col gap-10">
          <SectionHeader
            headingId="contacts-heading"
            eyebrow="Contact"
            title="Let's build something that scales."
            description="Have a project, a role, or just a question? My inbox is open and I usually reply within a day."
          />

          <AnimatedWrapper delay={0.1}>
            <ul className="divide-y divide-border border-y border-border">
              {channels.map((channel) => {
                const inner = (
                  <>
                    <span className="flex items-center gap-3 text-sm text-muted-foreground">
                      <channel.icon
                        className="size-4"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      {channel.label}
                    </span>
                    <span className="truncate font-mono text-sm">
                      {channel.value}
                    </span>
                  </>
                );
                return (
                  <li key={channel.label}>
                    {channel.href ? (
                      <Link
                        href={channel.href}
                        target={channel.external ? '_blank' : undefined}
                        rel={channel.external ? 'noopener noreferrer' : undefined}
                        className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-brand">
                        {inner}
                      </Link>
                    ) : (
                      <div className="flex items-center justify-between gap-4 py-4">
                        {inner}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </AnimatedWrapper>

          <AnimatedWrapper delay={0.18}>
            <div className="flex flex-col gap-3">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Elsewhere
              </p>
              <SocialLinks className="-ml-2" />
            </div>
          </AnimatedWrapper>
        </div>

        <AnimatedWrapper from="right" delay={0.1}>
          <ContactForm />
        </AnimatedWrapper>
      </div>
    </section>
  );
};

export default ContactSection;
