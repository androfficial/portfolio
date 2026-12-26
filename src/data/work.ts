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
  company: string;
  period: Period;
}

const cases: CaseContent[] = [
  {
    id: 'fabu',
    title: 'From a personalized quiz to a paid subscription.',
    context:
      'Most of FABU’s paid traffic went through a quiz. I built the React and Remix frontend so the team could change questions and offers without rebuilding checkout.',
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
    outcome: 'The team could A/B test each campaign. Customers could resume checkout after a failed payment.',
    stack: ['React', 'Remix', 'TypeScript', 'Solidgate'],
    visualLabel:
      'Traffic from Facebook, AppLovin and Google Ads flows through two quiz variants into checkout, upsell and subscription.',
  },
  {
    id: 'posbox',
    title: 'One checkout for split payments, returns and interrupted sales.',
    context:
      'When a shopper pays partly in cash and partly by card, the cashier needs to track the remaining balance and round only the cash amount.',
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
      'I built controls for combining payment methods on one receipt. Cashiers can put a sale on hold and pick up where they left off.',
    stack: ['Vue', 'Nuxt', 'Pinia', 'Big.js'],
    visualLabel: 'A printed receipt connects checkout, fiscal data, payments, loyalty, inventory and documents.',
  },
  {
    id: '4hub',
    title: 'Calls, messages and files in one workspace.',
    context:
      'Teams needed to share files while talking, then see what had changed after a call. I built the calling, chat and file management interfaces in React.',
    outcome:
      'Upload progress and an activity history let teammates follow transfers during a call and check them later.',
    highlights: [
      {
        title: 'Communication',
        text: 'I used WebRTC for video and WebSocket for chat, so teammates could share a link or leave a message during a call.',
      },
      {
        title: 'File activity',
        text: 'I added feedback for transfers in progress and activity tracking for users working with large collections of files.',
      },
      {
        title: 'Project coordination',
        text: 'I also built Kanban boards, task scheduling and dashboards for project progress and storage usage.',
      },
    ],
    stack: ['React', 'TypeScript', 'WebRTC', 'WebSocket'],
    visualLabel: 'A live video call connects to a team conversation and a file upload with a progress indicator.',
  },
];

export const caseStudies: CaseStudy[] = cases.map((content) => {
  const { role, project } = findCaseProject(content.id);
  return {
    ...content,
    name: project.name,
    company: role.company,
    period: role.period,
  };
});

export function caseAnchorId(id: CaseId) {
  return `case-${id}`;
}
