export interface ProjectSample {
  name: string;
  repo: string;
  feature: string;
  file: string;
  stack: string;
  demo?: string;
}

export const samples: ProjectSample[] = [
  {
    name: 'AI Chat',
    repo: 'vue-ai-chat',
    file: '43e7e78e22b236b3e16462f921ae5c3fe358e0fa/src/composables/useStreamBuffer.ts#L56-L122',
    feature: 'Replies arrive in bursts. A Vue composable slows down at punctuation and speeds up as the buffer fills.',
    stack: 'Vue 3, TypeScript, Pinia, Vuetify',
  },
  {
    name: 'Time Bridge',
    repo: 'react-time-bridge',
    file: '5cb13a212729f0d4852881548edda32a0c9783a2/src/utils/meeting-utils.ts#L161-L212',
    feature: 'The planner checks 24 start times against local working hours and recommends three options.',
    stack: 'React 19, TypeScript, Tailwind CSS, Radix UI',
    demo: 'https://react-time-bridge.vercel.app/',
  },
  {
    name: 'Attendance Journal',
    repo: 'react-attendance-journal',
    file: '30585b825ed11ce8e1b95e62ab2124c5679b910a/src/components/StudentsTable.tsx#L40-L88',
    feature: 'A cell updates immediately. If the request fails, the UI restores a snapshot of the React Query cache.',
    stack: 'React, TypeScript, React Query, Material UI',
  },
  {
    name: 'Crypto Tracker',
    repo: 'react-crypto-tracker',
    file: '09de99bbc59b20b0ba6fb76d1fb967f5abb75d48/src/api/api.ts#L6-L36',
    feature:
      'The price feed reconnects after a dropped WebSocket connection, with a five-second delay between attempts.',
    stack: 'React, TypeScript, WebSocket',
  },
];
