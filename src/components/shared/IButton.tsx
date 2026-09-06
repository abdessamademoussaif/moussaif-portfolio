import Link from 'next/link';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface IButtonProps {
  text: string;
  href?: string;
  external?: boolean;
  variant?: 'default' | 'outline' | 'ghost';
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

const IButton = ({
  text,
  href,
  external = false,
  variant = 'default',
  className,
  type = 'button',
  disabled,
}: IButtonProps) => {
  const Icon = external ? ArrowUpRight : ArrowRight;

  const content = (
    <>
      {text}
      <Icon
        className={cn(
          'size-4 transition-transform duration-200 group-hover:translate-x-0.5',
          external && 'group-hover:-translate-y-0.5'
        )}
        aria-hidden="true"
      />
    </>
  );

  if (href) {
    return (
      <Button
        asChild
        size="lg"
        variant={variant}
        className={cn('group', className)}>
        <Link
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}>
          {content}
        </Link>
      </Button>
    );
  }

  return (
    <Button
      type={type}
      size="lg"
      variant={variant}
      disabled={disabled}
      className={cn('group', className)}>
      {content}
    </Button>
  );
};

export { IButton };
