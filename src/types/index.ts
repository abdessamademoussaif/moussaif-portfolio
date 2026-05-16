/**
 * Type definitions for the portfolio application
 */

/** Social link type */
export interface SocialLink {
  id: string;
  href: string;
  label?: string;
}

/** Personal data type */
export interface PersonalData {
  firstName: string;
  lastName: string;
  birthYear: number;
  phone: string;
  email: string;
  address: string;
}

/** Project showcase type */
export interface Project {
  id: string | number;
  title: string;
  description: string;
  image: string;
  demoLink: string;
  githubLink: string;
  technologies?: string[];
}

/** Skill type */
export interface Skill {
  id: number;
  name: string;
  imgSrc: string;
  category?: string;
}

/** Experience type */
export interface Experience {
  date: string;
  company: string;
  title: string;
  description?: string;
}

/** Service type */
export interface Service {
  id: string;
  title: string;
  description: string;
}
