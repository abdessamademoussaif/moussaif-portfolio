import { MoveUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface IButtonProps {
  /** The button text to display */
  text: string;
}

/**
 * Interactive button component with animated arrow icon
 * Used throughout the portfolio for CTAs and navigation
 * Features smooth hover animations and gradient styling
 */
const IButton = ({ text }: IButtonProps) => {
  return (
    <Button 
      size="lg" 
      className="group cursor-pointer capitalize rounded transition-all duration-200"
    >
      {text}
      <MoveUpRight
        className="-me-1 w-fit transition-transform duration-200 group-hover:translate-x-1 group-active:scale-90 bg-gradient size-5"
        size={20}
        color="var(--primary-foreground)"
        aria-hidden="true"
      />
    </Button>
  );
};

export { IButton };
