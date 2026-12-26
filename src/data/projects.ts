export interface ProjectSample {
  name: string;
  repo: string;
  feature: string;
  stack: string;
  demo?: string;
}

export const samples: ProjectSample[] = [
  {
    name: 'AI Chat',
    repo: 'vue-ai-chat',
    feature:
      'Stop a streaming reply, edit an earlier message or retry a prompt. Conversations support Markdown and highlighted code in an English or Ukrainian interface.',
    stack: 'Vue 3, TypeScript, Pinia, Vuetify',
  },
  {
    name: 'Time Bridge',
    repo: 'react-time-bridge',
    feature:
      'Compare working hours across time zones and see which meeting slots work for everyone in their local time.',
    stack: 'React 19, TypeScript, Tailwind CSS, Radix UI',
    demo: 'https://react-time-bridge.vercel.app/',
  },
  {
    name: 'Attendance Journal',
    repo: 'react-attendance-journal',
    feature:
      'Mark a student absent and the cell changes immediately. If the server rejects the update, the journal restores the previous value.',
    stack: 'React, TypeScript, React Query, Material UI',
  },
  {
    name: 'Crypto Tracker',
    repo: 'react-crypto-tracker',
    feature:
      'Watch prices change in real time and keep your favorite assets in view. The client reconnects automatically if the WebSocket stream drops.',
    stack: 'React, TypeScript, WebSocket',
  },
];
