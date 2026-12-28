import type { Period } from './types';

export interface ContactLink {
  id: 'linkedin' | 'telegram' | 'github';
  label: string;
  href: string;
}

export interface Degree {
  degree: string;
  field: string;
  period: Period;
}

export interface Education {
  school: string;
  city: string;
  degrees: Degree[];
}

export interface Language {
  name: string;
  code: string;
  level: string;
}

const years = '5+';
const role = 'AI Software Engineer';
const name = 'Andrii Nakonechnyi';

export const profile = {
  name,
  firstName: 'Andrii',
  lastName: 'Nakonechnyi',
  role,
  city: 'Kyiv',
  country: 'Ukraine',
  countryCode: 'UA',
  timeZone: 'Europe/Kyiv',
  years,
  cv: 'Andrii_Nakonechnyi_AI_Software_Engineer_CV.pdf',
  lead: `I’ve spent ${years} years building checkout flows, subscriptions and real-time apps with React, Vue and TypeScript. At Checkbox Group, I build the tools cashiers use to split payments and recover interrupted sales.`,
  stackLine: ['React', 'TypeScript', 'Vue', 'Nuxt', 'Remix', 'Angular'],
  tagline: 'Payments, real-time collaboration and AI automation.',
  metaTitle: `${name} · ${role}`,
  metaDescription: `${role} in Kyiv with ${years} years of frontend experience. Explore React and Vue projects, checkout flows, real-time apps and AI automation.`,
} as const;

export const contacts: ContactLink[] = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/andrii-nkn/' },
  { id: 'telegram', label: 'Telegram', href: 'https://t.me/MistrixOreo' },
  { id: 'github', label: 'GitHub', href: 'https://github.com/androfficial' },
];

export const languages: Language[] = [
  { name: 'Ukrainian', code: 'uk', level: 'Native' },
  { name: 'English', code: 'en', level: 'B1, Intermediate' },
];

export const education: Education = {
  school: 'National Academy of the Security Service of Ukraine',
  city: 'Kyiv',
  degrees: [
    {
      degree: 'Master of National Security',
      field: 'Cybersecurity, State Security in Information Sphere',
      period: { from: '2021', to: '2023' },
    },
    {
      degree: 'Bachelor of Management',
      field: 'Management of Restricted Information Security',
      period: { from: '2017', to: '2021' },
    },
  ],
};

export function findContact(id: ContactLink['id']): ContactLink {
  const contact = contacts.find((item) => item.id === id);
  if (!contact) throw new Error(`Unknown contact: ${id}`);
  return contact;
}
