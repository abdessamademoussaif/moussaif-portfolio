import HeroSection from './HeroSection';
import AboutSection from './AboutSection';
import ExperienceSection from './ExperienceSection';
import { ServicesSection } from './ServicesSection';
import SkillsSection from './SkillsSection';
import ProjectsSection from './ProjectsSection';
import { ContactSection } from './ContactSection';

const LandingPage = () => {
  return (
    <main 
      className="*:min-h-screen *:pt-20 *:lg:pt-28 *:px-6 *:lg:px-24"
      style={{ marginLeft: 'var(--sidebar-margin, 0)' }}
    >
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ServicesSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
    </main>
  );
};

export default LandingPage;
