import { ReactNode } from 'react';

interface MyInfoProps {
  /** The text content to display */
  text: ReactNode;
  /** The icon element to display (typically Lucide React icon) */
  icon: ReactNode;
}

/**
 * Info display component
 * Shows text with an accompanying icon in a compact card format
 * Used for displaying contact info and personal details
 */
const MyInfo = ({ text, icon }: MyInfoProps) => (
  <div className="flex items-center gap-3 text-sm">
    <span className="p-2 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
      {icon}
    </span>

    <span className="truncate max-w-[180px]">
      {text}
    </span>
  </div>
);

export { MyInfo };
