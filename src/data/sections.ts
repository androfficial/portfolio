import { formatIndex } from '../utils/format';

export type SectionId = 'work' | 'projects' | 'approach' | 'experience' | 'skills' | 'contact';

export interface Section {
  id: SectionId;
  label: string;
  eyebrow?: string;
  title: string;
  intro: string;
}

export const sections: Section[] = [
  {
    id: 'work',
    label: 'Work',
    eyebrow: 'Selected work',
    title: 'Two ways to get checkout right.',
    intro:
      'At FABU, a customer can pick up a subscription checkout after a payment fails. At Posbox, a cashier can recover a receipt during a sale. The diagrams illustrate these private products.',
  },
  {
    id: 'projects',
    label: 'Code',
    title: 'Public projects.',
    intro:
      'Explore the source behind a bilingual AI chat, a meeting planner and two examples of handling live data in React.',
  },
  {
    id: 'approach',
    label: 'Approach',
    title: 'How I work.',
    intro:
      'I use AI for personal automation and development. In product work, I focus on how people recover from errors and how teams measure changes.',
  },
  {
    id: 'experience',
    label: 'Experience',
    title: 'From agency projects to product platforms.',
    intro:
      'I started at an agency in 2021. Since then, I’ve built collaboration tools, subscription flows and retail software.',
  },
  {
    id: 'skills',
    label: 'Skills',
    title: 'Tools behind the work.',
    intro:
      'I use React and Vue for most product interfaces. My Angular experience includes internal tools with role-based access.',
  },
  {
    id: 'contact',
    label: 'Contact',
    title: 'Let’s talk.',
    intro: 'The quickest way to reach me is LinkedIn or Telegram. My public code is on GitHub.',
  },
];

export function getSection(id: SectionId) {
  const position = sections.findIndex((section) => section.id === id);
  const section = sections[position];
  if (!section) throw new Error(`Unknown section: ${id}`);
  return {
    ...section,
    index: formatIndex(position + 1),
    eyebrow: section.eyebrow ?? section.label,
    titleId: `${section.id}-title`,
  };
}

export type SectionView = ReturnType<typeof getSection>;
