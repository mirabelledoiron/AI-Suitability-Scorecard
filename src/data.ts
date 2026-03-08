import type { Criterion, Result, CategoryKey } from './types';

export const CRITERIA: Criterion[] = [
  {
    id: 1,
    title: 'How often does this workflow happen?',
    risk: false,
    sub: 'AI only makes sense for tasks you do repeatedly — rare work doesn\'t justify the setup.',
    opts: [
      { label: 'Constantly — 10 or more times a week', score: 5 },
      { label: 'Regularly — a few times a week', score: 3 },
      { label: 'Occasionally — once a week or less', score: 1 },
    ],
  },
  {
    id: 2,
    title: 'What does the starting point look like each time?',
    risk: false,
    sub: 'AI produces better results when it\'s always working from the same type of material.',
    opts: [
      { label: 'Always the same — a form, template, or consistent format', score: 5 },
      { label: 'Roughly similar, but varies case by case', score: 3 },
      { label: 'Different every time — a call, email, or freeform notes', score: 1 },
    ],
  },
  {
    id: 3,
    title: 'When the task is done, how do you know if it\'s right?',
    risk: false,
    sub: 'If there\'s no clear way to check the result, errors can pass through unnoticed.',
    opts: [
      { label: 'Easy to check — there\'s a clear right or wrong answer', score: 5 },
      { label: 'Needs experience to judge — only an expert can tell', score: 3 },
      { label: 'It\'s a judgment call — reasonable people might disagree', score: 1 },
    ],
  },
  {
    id: 4,
    title: 'Does a human review the result before the client sees it?',
    risk: true,
    sub: 'This is the most critical safety check. If AI output goes straight to a client with no review, mistakes become your problem immediately.',
    opts: [
      { label: 'Always — someone checks it before it goes out', score: 5 },
      { label: 'Sometimes — depends on the situation', score: 3 },
      { label: 'No — it goes directly to the client or into a live system', score: 1 },
    ],
  },
  {
    id: 5,
    title: 'When this workflow is slow or painful, what\'s the real reason?',
    risk: false,
    sub: 'AI is good at handling volume. It\'s not good at replacing judgment or knowing a client well.',
    opts: [
      { label: 'Too much of it — not enough time to get through it all', score: 5 },
      { label: 'Both — volume is a problem and figuring out the right approach is too', score: 3 },
      { label: 'It requires careful thinking, expertise, or knowing the client personally', score: 1 },
    ],
  },
  {
    id: 6,
    title: 'What happens if something goes wrong?',
    risk: true,
    sub: 'The higher the consequence, the more a human needs to own the outcome — not a tool.',
    opts: [
      { label: 'Low stakes — internal, easy to fix, no one outside the team is affected', score: 5 },
      { label: 'Moderate — awkward or costly, but recoverable', score: 3 },
      { label: 'Serious — could damage the client relationship, reputation, or create legal issues', score: 1 },
    ],
  },
  {
    id: 7,
    title: 'Do you have past examples or material to work from?',
    risk: false,
    sub: 'AI needs something to reference or learn from. Starting from scratch every time is a weak signal.',
    opts: [
      { label: 'Yes — past examples, templates, and documentation already exist', score: 5 },
      { label: 'Some — there\'s material but it\'s incomplete or scattered', score: 3 },
      { label: 'No — every time starts from a blank page', score: 1 },
    ],
  },
  {
    id: 8,
    title: 'Does the final result follow a predictable structure?',
    risk: false,
    sub: 'If outputs look roughly the same every time, AI can help produce them. Unique, personal outputs are much harder.',
    opts: [
      { label: 'Yes — same structure every time, almost like filling in a template', score: 5 },
      { label: 'Mostly — a similar shape but meaningfully customised each time', score: 3 },
      { label: 'No — every output is unique, personal, or creative', score: 1 },
    ],
  },
];

export const RESULTS: Record<CategoryKey, Result> = {
  'no-fit': {
    tag: 'No AI Fit',
    title: 'Leave alone or redesign the process first',
    body: 'Most criteria score low here. The workflow lacks the volume, structure, or verifiability that AI requires. Before any tool conversation, examine whether the workflow itself needs redesigning — adding AI to a broken process makes the process faster and more broken.',
    examples: {
      tools: ['Notion', 'Asana', 'Miro', 'Loom'],
      flow: 'Map the current workflow → identify where the real friction is → redesign the process → then revisit whether any tooling helps',
      note: 'Example: Spokesperson training is slow because executives arrive underprepared — the fix is a better pre-session briefing package, not an AI tool.',
    },
  },
  'automation': {
    tag: 'Automation Candidate',
    title: 'Traditional automation — not AI',
    body: 'This workflow has some structure and repeatability, but not enough judgment-free volume for AI to add value over simpler solutions. Consider Zapier, Make, scripts, or platform-native automation first. These are cheaper, more predictable, and easier to govern.',
    examples: {
      tools: ['Zapier', 'Make', 'HubSpot Workflows', 'Google Apps Script'],
      flow: 'Define the trigger event → map the action steps → build and test → monitor for errors',
      note: 'Example: New client intake form submitted → auto-create CRM contact → send welcome email → notify account manager in Slack.',
    },
  },
  'ai-assisted': {
    tag: 'AI-Assisted',
    title: 'AI can support — but a human must own it',
    body: 'Strong candidate for AI assistance in drafting, summarizing, classifying, or researching. The human stays in the loop and makes all final decisions. AI reduces effort, not accountability. Start with a copilot approach before considering anything automated.',
    examples: {
      tools: ['Claude', 'ChatGPT', 'Perplexity', 'Notion AI', 'Otter.ai'],
      flow: 'Human defines the task → AI generates a first draft → Human reviews, edits, and refines → Human approves and delivers',
      note: 'Example: AM briefs Claude on the client, the journalist, and the story angle → AI drafts the pitch → AM rewrites for tone and relationship context → AM sends it.',
    },
  },
  'ai-system': {
    tag: 'AI System Candidate',
    title: 'Worth building a proper AI workflow',
    body: 'High volume, structured inputs, verifiable outputs, and manageable error stakes make this a strong candidate for a custom AI system — not just a copilot. Investing in a proper solution here will compound returns. Define success metrics before building.',
    examples: {
      tools: ['Claude API', 'n8n', 'Make + AI', 'Relevance AI'],
      flow: 'Structured input received → AI processes and generates output → automated quality check → human approval gate → delivery',
      note: 'Example: SEO brief submitted → AI generates full article draft with keyword optimization → editor reviews for accuracy and voice → approved draft published to CMS.',
    },
  },
};
