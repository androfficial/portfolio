export type SectionId = 'work' | 'projects' | 'experience' | 'contact';

export interface Section {
  id: SectionId;
  label: string;
  title: string;
  intro?: string;
}

export const sections: Section[] = [
  {
    id: 'work',
    label: 'Work',
    title: 'Selected work',
    intro: 'These diagrams show how each product works. The original interfaces and source code are private.',
  },
  {
    id: 'projects',
    label: 'Code',
    title: 'Inside the code',
    intro: 'Four frontend decisions from my public projects. Each example links to the lines of code behind it.',
  },
  {
    id: 'experience',
    label: 'Experience',
    title: 'Experience',
  },
  {
    id: 'contact',
    label: 'Contact',
    title: 'Get in touch',
  },
];

export function getSection(id: SectionId) {
  const section = sections.find((item) => item.id === id);
  if (!section) throw new Error(`Unknown section: ${id}`);
  return { ...section, titleId: `${section.id}-title` };
}

export type SectionView = ReturnType<typeof getSection>;
