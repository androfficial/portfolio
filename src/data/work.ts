import { findCaseProject, type CaseId } from './experience';
import type { Period } from './types';

export interface Highlight {
  title: string;
  text: string;
}

interface CaseContent {
  id: CaseId;
  title: string;
  context: string;
  highlights: Highlight[];
  outcome: string;
  stack: string[];
  visualLabel: string;
}

export interface CaseStudy extends CaseContent {
  name: string;
  kind?: string;
  company: string;
  role: string;
  period: Period;
}

const cases: CaseContent[] = [
  {
    id: 'fabu',
    title: 'From a personalized quiz to a paid subscription.',
    context:
      'Most of FABU’s paid traffic went through a quiz. I owned the frontend in React and Remix. The team needed to try different questions and offers without rebuilding the entire checkout for every campaign.',
    highlights: [
      {
        title: 'Reusable quiz steps',
        text: 'I designed reusable quiz modules so the team could adapt the questions and their order for each campaign.',
      },
      {
        title: 'Experiments across channels',
        text: 'I built personalized paths for Facebook, AppLovin and Google Ads campaigns and supported A/B tests of different quiz flows.',
      },
      {
        title: 'Checkout recovery',
        text: 'I integrated Solidgate subscriptions and upsells, with payment fallbacks and session recovery for interrupted purchases.',
      },
      {
        title: 'Consistent tracking',
        text: 'I centralized quiz and checkout events for Facebook Pixel, AppsFlyer, AppLovin and Google Tag Manager.',
      },
    ],
    outcome: 'The team could compare quiz variants across campaigns. Customers could resume an interrupted checkout.',
    stack: ['React', 'Remix', 'TypeScript', 'Solidgate', 'Tailwind CSS', 'Vite'],
    visualLabel:
      'Traffic from Facebook, AppLovin and Google Ads flows through two quiz variants into checkout, upsell and subscription.',
  },
  {
    id: 'posbox',
    title: 'One checkout for split payments, returns and interrupted sales.',
    context:
      'At Checkbox Group, I build the Vue and Nuxt interfaces that cashiers use at the counter. A single sale can involve several payment methods, a deferred receipt or a refund on a later shift.',
    highlights: [
      {
        title: 'Payment methods',
        text: 'I built split payments, integrated IBAN and Monobank and implemented rounding rules for cash payments.',
      },
      {
        title: 'Receipt recovery',
        text: 'I added controls to defer a receipt, recover an interrupted sale, process returns and issue refunds.',
      },
      {
        title: 'Store operations',
        text: 'I worked on cashier shifts, barcode scanning and stock checks, as well as purchase history and loyalty programs.',
      },
      {
        title: 'Multiple markets',
        text: 'I refactored how the frontend handles API requests and reorganized translations for different markets.',
      },
    ],
    outcome:
      'Cashiers can complete a sale using more than one payment method and recover a receipt when checkout is interrupted.',
    stack: ['Vue.js', 'Nuxt.js', 'JavaScript', 'Pinia', 'Vuetify', 'Big.js', 'SCSS'],
    visualLabel: 'A printed receipt connects checkout, fiscalization, payments, loyalty, inventory and documents.',
  },
];

export const caseStudies: CaseStudy[] = cases.map((content) => {
  const { role, project } = findCaseProject(content.id);
  return {
    ...content,
    name: project.name,
    kind: project.kind,
    company: role.company,
    role: role.title,
    period: role.period,
  };
});

export function caseAnchorId(id: CaseId) {
  return `case-${id}`;
}
