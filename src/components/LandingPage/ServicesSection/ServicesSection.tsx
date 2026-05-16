import { SectionHeader } from '../../shared';
import ServicesAccordion from './ServicesAccordion';

/**
 * Services section - Overview of specializations
 * Details various technical services and expertise areas
 */
const ServicesSection = () => {
  return (
    <section id="services" className="!min-h-fit w-full max-w-screen">
      <SectionHeader 
        label="services"
        title="my specialties"
        className="mb-12"
      />
      <ServicesAccordion/>
    </section>
  );
};

export default ServicesSection;
