'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

import { ThemeSwitch } from '@/components/ui';
import { SocialLinks } from '@/components/shared';
import { personalData } from '@/services/data';
import { cn } from '@/lib/utils';
import Logo from './Logo';

export const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'services', label: 'Services' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contacts', label: 'Contact' },
];

interface SideBarContentProps {
  onNavigate?: () => void;
}

const useActiveSection = () => {
  const [active, setActive] = useState('home');

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollBottom = window.innerHeight + window.scrollY;
      const atBottom = scrollBottom >= document.body.scrollHeight - 2;
      if (atBottom) {
        setActive(sections[sections.length - 1].id);
        return;
      }
      const threshold = window.innerHeight * 0.4;
      let current = sections[0].id;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= threshold) current = s.id;
      }
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return active;
};

const SideBarContent = ({ onNavigate }: SideBarContentProps) => {
  const active = useActiveSection();
  const year = new Date().getFullYear();

  return (
    <div className="flex h-full flex-col justify-between gap-10">
      <div className="flex flex-col gap-10">
        <Logo />

        <nav aria-label="Primary">
          <ul className="flex flex-col gap-0.5">
            {sections.map((s) => {
              const isActive = active === s.id;
              return (
                <li key={s.id}>
                  <Link
                    href={`#${s.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={onNavigate}
                    className={cn(
                      'group flex items-center gap-3 rounded-md px-2 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground',
                      isActive && 'text-foreground'
                    )}>
                    <span
                      aria-hidden="true"
                      className={cn(
                        'h-px w-4 shrink-0 bg-border transition-all duration-300 group-hover:w-6 group-hover:bg-muted-foreground',
                        isActive && 'bg-gradient w-6 group-hover:bg-gradient'
                      )}
                    />
                    {s.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="flex flex-col gap-6">
        {personalData.available && (
          <p className="flex items-center gap-2.5 font-mono text-xs text-muted-foreground">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-success" />
            </span>
            Available for new work
          </p>
        )}

        <div className="flex items-center justify-between gap-2">
          <SocialLinks className="-ml-2" />
          <ThemeSwitch />
        </div>

        <p className="font-mono text-[11px] leading-relaxed text-muted-foreground">
          &copy; {year} {personalData.firstName} {personalData.lastName}
        </p>
      </div>
    </div>
  );
};

export default SideBarContent;
