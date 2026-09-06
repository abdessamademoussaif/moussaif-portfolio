import { personalData } from '@/services/data';

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="flex flex-col gap-2 border-t border-border py-8 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
      <p>
        &copy; {year} {personalData.firstName} {personalData.lastName}. All
        rights reserved.
      </p>
      <p>Designed and built with Next.js</p>
    </footer>
  );
};

export default Footer;
