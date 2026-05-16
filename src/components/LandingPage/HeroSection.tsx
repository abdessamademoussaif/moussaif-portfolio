import Image from 'next/image';
import { AnimatedWrapper, IButton } from '../shared';
import Link from 'next/link';
import { personalData } from '@/services/data';

/**
 * Hero section - First impression of the portfolio
 * Displays developer name, title, and professional image
 */
const HeroSection = () => {
  const { firstName, lastName } = personalData;
  
  return (
    <section
      className="flex flex-col xl:flex-row items-center justify-between w-full max-w-screen gap-12"
      id="home"
      aria-label="Hero section introducing the developer"
    >
      <article className="flex-1 flex flex-col gap-8">
        <AnimatedWrapper from="right">
          <h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold uppercase leading-tight"
            id="hero-heading"
          >
            my name is{' '}
            <span className="bg-gradient bg-clip-text text-transparent">
              {firstName} {lastName}
            </span>
            ...
          </h1>
        </AnimatedWrapper>
        
        <AnimatedWrapper from="left" delay={0.1}>
          <div className="flex flex-col gap-2">
            <p className="text-2xl md:text-3xl font-bold capitalize">
              back end developer
            </p>
            <p className="text-lg text-muted-foreground font-medium">
              based in Morocco
            </p>
          </div>
        </AnimatedWrapper>
        
        <AnimatedWrapper from="right" delay={0.2}>
          <Link href="#contacts" aria-label="Navigate to contact section">
            <IButton text="talk with me" />
          </Link>
        </AnimatedWrapper>
      </article>

      <AnimatedWrapper from="left" delay={0.15}>
        <div className="flex-1 flex items-center justify-center">
          <div className="w-full max-w-sm">
            <Image
              src="/images/hero.webp"
              alt={`${firstName} ${lastName}, Back End Developer based in Morocco`}
              priority
              width={600}
              height={520}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 85vw, 500px"
              className="border-2 border-fuchsia-400 rounded-full object-cover w-full h-auto" 
            />
          </div>
        </div>
      </AnimatedWrapper>
    </section>
  );
};

export default HeroSection;
