import Link from 'next/link';

const Logo = () => (
  <Link
    href="#home"
    className="inline-flex items-baseline font-mono text-base font-medium tracking-tight text-foreground"
    aria-label="Moussaif, back to top">
    moussaif
    <span className="text-brand" aria-hidden="true">
      .
    </span>
  </Link>
);

export default Logo;
