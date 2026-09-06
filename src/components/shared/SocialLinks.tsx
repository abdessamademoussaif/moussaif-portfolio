import Link from 'next/link';
import { Github, Instagram, Linkedin } from 'lucide-react';

import { socialLinks } from '@/services/data';
import { cn } from '@/lib/utils';

const icons = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
};

interface SocialLinksProps {
  className?: string;
}

export const SocialLinks = ({ className }: SocialLinksProps) => {
  return (
    <ul className={cn('flex items-center gap-1', className)}>
      {socialLinks.map((s) => {
        const Icon = icons[s.id];
        return (
          <li key={s.id}>
            <Link
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="inline-flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
              <Icon className="size-4" aria-hidden="true" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
};
