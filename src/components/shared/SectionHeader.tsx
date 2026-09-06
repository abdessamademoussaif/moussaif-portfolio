import { cn } from '@/lib/utils';
import { AnimatedWrapper } from './AnimatedWrapper';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  headingId?: string;
}

const SectionHeader = ({
  eyebrow,
  title,
  description,
  className,
  headingId,
}: SectionHeaderProps) => (
  <AnimatedWrapper className={cn('flex flex-col gap-4', className)}>
    <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
      <span className="bg-gradient h-px w-8" aria-hidden="true" />
      {eyebrow}
    </p>
    <h2
      id={headingId}
      className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
      {title}
    </h2>
    {description && (
      <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">
        {description}
      </p>
    )}
  </AnimatedWrapper>
);

export { SectionHeader };
