export interface Principle {
  title: string;
  text: string;
  practice: string;
}

export const principles: Principle[] = [
  {
    title: 'Automate the checks',
    text: 'In a personal project, I use Claude Cowork to draft document revisions from a verified set of facts. I review the changes before approving the result.',
    practice:
      'A Python workflow turns YAML into PDFs with Jinja2 and Playwright. It checks text, links and page layout and shows me what changed.',
  },
  {
    title: 'Review AI-generated code',
    text: 'I split independent development tasks across Codex agents and check library documentation with Context7 through MCP.',
    practice:
      'I review the combined diff and try the affected interactions in the browser, including keyboard navigation and small screens.',
  },
  {
    title: 'Design for interruptions',
    text: 'Before building a payment flow, I map what the user can recover if a step fails.',
    practice: 'At FABU, I added session recovery to checkout. At Posbox, I work on deferred receipts and returns.',
  },
  {
    title: 'Make experiments comparable',
    text: 'A checkout change is hard to evaluate if each quiz variant records the same action differently.',
    practice:
      'For FABU, I moved event tracking into a shared layer so the team could compare paths from a campaign to checkout.',
  },
];
