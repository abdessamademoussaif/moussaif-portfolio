import HeroSection from './HeroSection';
import AboutSection from './AboutSection';
import ExperienceSection from './ExperienceSection';
import { ServicesSection } from './ServicesSection';
import SkillsSection from './SkillsSection';
import ProjectsSection from './ProjectsSection';
import { ContactSection } from './ContactSection';
import Footer from './Footer';

const LandingPage = () => {
  return (
    <main className="pt-14 lg:pl-72 lg:pt-0">
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8 lg:px-12">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ServicesSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
        <Footer />
      </div>
    </main>
  );
};

export default LandingPage;
