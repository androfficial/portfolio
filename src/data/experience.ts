import type { Period } from './types';

export type CaseId = 'fabu' | 'posbox' | '4hub';

export interface Project {
  name: string;
  kind?: string;
  text: string;
  caseId?: CaseId;
  stack: string[];
}

export interface Role {
  company: string;
  title: string;
  location: string;
  period: Period;
  projects: Project[];
}

export const roles: Role[] = [
  {
    company: 'Checkbox Group',
    title: 'Frontend Developer',
    location: 'Kyiv, Ukraine',
    period: { from: 'Jan 2026', to: 'Present' },
    projects: [
      {
        name: 'Posbox',
        kind: 'POS and retail management platform',
        text: 'I work on the Vue and Nuxt point of sale, from cash rounding and refunds to loyalty programs and inventory checks.',
        caseId: 'posbox',
        stack: ['Vue.js', 'Nuxt.js', 'Pinia', 'Vuetify', 'SCSS'],
      },
    ],
  },
  {
    company: 'w7g (ex SuitsMe), Genesis Tech',
    title: 'Frontend Developer',
    location: 'Kyiv, Ukraine',
    period: { from: 'Dec 2023', to: 'Oct 2025' },
    projects: [
      {
        name: 'FABU',
        kind: 'FemTech wellness app',
        text: 'I owned the quiz frontend, Solidgate subscriptions and event tracking across paid campaigns.',
        caseId: 'fabu',
        stack: ['React', 'Remix', 'TypeScript', 'Tailwind CSS'],
      },
      {
        name: 'SuitsMe',
        kind: 'Mobile game',
        text: 'I developed a CMS for content teams and integrated WebGL rendering into responsive game interfaces.',
        stack: ['Vue.js', 'TypeScript', 'Vuex', 'Vuetify', 'Tailwind CSS', 'Vite'],
      },
    ],
  },
  {
    company: 'GetWin',
    title: 'Frontend Developer',
    location: 'Kyiv, Ukraine',
    period: { from: 'Aug 2022', to: 'Nov 2023' },
    projects: [
      {
        name: '4HUB',
        caseId: '4hub',
        kind: 'Team collaboration platform',
        text: 'I built WebRTC calls, WebSocket chat and file transfers. I also worked on Kanban boards, scheduling and analytics.',
        stack: ['React', 'TypeScript', 'Redux', 'WebRTC', 'WebSocket', 'Chart.js', 'Jest'],
      },
      {
        name: 'TeamCollab',
        kind: 'Internal admin portal',
        text: 'I built an Angular admin portal with role-based access and live activity reports.',
        stack: ['Angular', 'TypeScript', 'RxJS', 'NgRx', 'Angular Material'],
      },
    ],
  },
  {
    company: 'abz.agency',
    title: 'Frontend Developer',
    location: 'Kyiv, Ukraine',
    period: { from: 'Aug 2021', to: 'Jul 2022' },
    projects: [
      {
        name: 'Agency projects',
        text: 'After a two-month internship, I joined full-time and built single-page apps, server-rendered sites, admin panels and browser extensions across React, Vue and Angular.',
        stack: ['React', 'Vue.js', 'Angular', 'Next.js', 'TypeScript', 'Cypress'],
      },
    ],
  },
];

export function findCaseProject(caseId: CaseId) {
  for (const role of roles) {
    const project = role.projects.find((item) => item.caseId === caseId);
    if (project) return { role, project };
  }
  throw new Error(`No project for case: ${caseId}`);
}
