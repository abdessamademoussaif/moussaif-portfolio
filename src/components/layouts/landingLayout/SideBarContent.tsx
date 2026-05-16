import Link from 'next/link';
import Image from 'next/image';
import { ThemeSwitch } from '@/components/ui';
import { socialLinks } from '@/services/data';
import { AnimatedWrapper } from '@/components/shared';
import { useNavigation } from '@/contexts/NavigationContext';

const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'contacts', label: 'Contacts' },
];

interface SideBarContentProps {
  setOpen: (open: boolean) => void;
}

const SideBarContent = ({ setOpen }: SideBarContentProps) => {
  const { activeSection } = useNavigation();

  return (
    <>
      <h1 className="text-xl font-mono font-bold  flex gap-4 ">

            <Link href="/">
            <span className=' text-fuchsia-600 px-0.5  bg-white'>M</span>
              oussaif
               <span className=' text-fuchsia-600  '>.</span>
            </Link>
          </h1>

      <nav className="flex flex-col gap-5 text-lg" aria-label="Main navigation">
        {sections.map((s, i) => (
          <AnimatedWrapper delay={0.15 * i} key={s.id} from="left">
            <Link
              className={`nav-link ${activeSection === s.id ? 'selected' : ''}`}
              href={`#${s.id}`}
              onClick={() => setOpen(false)}
              aria-current={activeSection === s.id ? 'page' : undefined}
            >
              {s.label}
            </Link>
          </AnimatedWrapper>
        ))}
      </nav>

      <div className="flex flex-col gap-7.5">
        <AnimatedWrapper from="left">
          <ThemeSwitch />
        </AnimatedWrapper>

        <AnimatedWrapper from="left" delay={0.15}>
          <div className="flex gap-3 p-1.5">
            {socialLinks.map((s) => (
              <Link
                key={s.id}
                target="_blank"
                href={s.href}
                className="p-2 bg-background dark:bg-background/10 rounded-full
                           transition-all duration-300 ease-in-out
                           hover:scale-110 
                           hover:bg-linear-to-r  hover:from-indigo-300  hover:to-pink-300"
              >
                <Image
                  src={`/social-icons/${s.id}.svg`}
                  alt={s.id}
                  width={24}
                  height={24}
                />
              </Link>
            ))}
          </div>
        </AnimatedWrapper>

        <AnimatedWrapper from="left" delay={0.30}>
          <p>
            Copyright &copy;2025 Abdessamade Moussaif. All rights reserved.
          </p>
        </AnimatedWrapper>
      </div>
    </>
  );
};

export default SideBarContent;
