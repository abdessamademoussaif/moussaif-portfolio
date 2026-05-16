'use client';

import { AnimatedWrapper } from './AnimatedWrapper';

interface SectionHeaderProps {
  /** Subtitle or small label before the heading */
  label?: string;
  /** Main section heading */
  title: string;
  /** Optional description text below the heading */
  description?: string;
  /** Custom className for container */
  className?: string;
}

/**
 * Reusable section header component with animated text
 * Used to introduce major sections with consistent styling
 */
export const SectionHeader = ({
  label,
  title,
  description,
  className = '',
}: SectionHeaderProps) => {
  return (
    <div className={`flex flex-col gap-4 ${className}`}>
      {label && (
        <AnimatedWrapper from="left">
          <p className="italic font-semibold capitalize text-muted-foreground">
            {label}
          </p>
        </AnimatedWrapper>
      )}

      <AnimatedWrapper from="left">
        <h2 className="text-3xl lg:text-5xl font-bold uppercase">
          {title}
        </h2>
      </AnimatedWrapper>

      {description && (
        <AnimatedWrapper from="left" delay={0.1}>
          <p className="text-base lg:text-lg text-muted-foreground max-w-2xl">
            {description}
          </p>
        </AnimatedWrapper>
      )}
    </div>
  );
};
