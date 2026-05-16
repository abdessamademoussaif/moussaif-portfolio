import { personalData } from '@/services/data';
import { AnimatedWrapper, SectionHeader } from '../../shared';
import ContactForm from './ContactForm';
import Link from 'next/link';
import { Mail, Phone } from 'lucide-react';

/**
 * Contact section - Call to action for getting in touch
 * Displays contact information and the main contact form
 */
const ContactSection = () => {
  return (
    <section id="contacts" className="flex items-center justify-center w-full max-w-screen">
      <div className="flex flex-col lg:flex-row gap-12 items-stretch justify-between w-full">
        <article className="flex-1 flex flex-col gap-8">
          <SectionHeader 
            label="contact"
            title="get in touch"
          />
          
          <AnimatedWrapper from="left" delay={0.2}>
            <p className="text-lg leading-relaxed text-muted-foreground">
              I&apos;m here to help! Whether you have questions, need support, or
              want to collaborate, feel free to reach out. Let&apos;s connect and
              make something great together!
            </p>
          </AnimatedWrapper>

          <AnimatedWrapper from="left" delay={0.3}>
            <div className="flex flex-col gap-4">
              <Link 
                href={`tel:${personalData.phone}`}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors"
              >
                <Phone className="w-5 h-5 text-gradient-start flex-shrink-0" />
                <span className="font-semibold">{personalData.phone}</span>
              </Link>
              
              <Link 
                href={`mailto:${personalData.email}`}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors"
              >
                <Mail className="w-5 h-5 text-gradient-start flex-shrink-0" />
                <span className="font-semibold break-all">{personalData.email}</span>
              </Link>
            </div>
          </AnimatedWrapper>
        </article>

        <article className="flex-1 w-full">
          <ContactForm />
        </article>
      </div>
    </section>
  );
};

export default ContactSection;
