import { socialLinks } from '@/services/data';
import Link from 'next/link';
import Image from 'next/image';

/**
 * Social links sidebar - Fixed right sidebar with social media links
 * Displays small icon buttons for connecting on various platforms
 * Includes decorative divider line
 */
export const SocialLinks = () => {
  return (
    <div className="fixed top-0 h-screen end-4 w-fit z-10 hidden lg:flex items-center">
      <div className="flex flex-col justify-center items-center gap-4">
        {socialLinks.map((s) => (
          <Link
            key={s.id}
            target="_blank"
            href={s.href}
            rel="noopener noreferrer"
            aria-label={`Visit ${s.id}`}
            className="p-3 dark:bg-primary border border-border rounded-full transition-all duration-200 hover:scale-110 hover:border-primary active:scale-95"
          >
            <Image
              src={`/social-icons/${s.id}.svg`}
              alt={`${s.id} icon`}
              width={18}
              height={18}
              className="w-[18px] h-[18px]"
            />
          </Link>
        ))}
        <span className="block w-[2px] h-20 bg-primary/30 rounded-xl mt-2"></span>
      </div>
    </div>
  );
};
