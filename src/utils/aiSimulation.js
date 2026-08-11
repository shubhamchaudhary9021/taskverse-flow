/**
 * Not a real model call -- a frontend-only simulation, same spirit as the
 * landing page demo. Produces a plausible task breakdown from a goal string
 * using keyword matching, so the "generate tasks" feature is genuinely
 * functional (it really does add tasks to your board), just not backed by
 * an actual LLM in this build.
 */
const TEMPLATES = [
  {
    keywords: ['podcast', 'launch'],
    tasks: [
      { title: 'Pick a podcast name and cover art', priority: 'medium' },
      { title: 'Record 3 pilot episodes', priority: 'high' },
      { title: 'Choose a hosting platform (Spotify/Anchor)', priority: 'low' },
      { title: 'Write show notes for episode 1', priority: 'medium' },
      { title: 'Schedule release date and announce', priority: 'medium' },
    ],
  },
  {
    keywords: ['study', 'exam', 'final', 'finals'],
    tasks: [
      { title: 'List all topics covered on the exam', priority: 'high' },
      { title: 'Block out daily study sessions in calendar', priority: 'medium' },
      { title: 'Do one practice test per topic', priority: 'high' },
      { title: 'Review weak areas from practice tests', priority: 'medium' },
      { title: 'Get a full night of sleep before the exam', priority: 'low' },
    ],
  },
  {
    keywords: ['launch', 'product', 'ship', 'release'],
    tasks: [
      { title: 'Write the launch announcement', priority: 'medium' },
      { title: 'QA the critical user flows', priority: 'high' },
      { title: 'Prep support docs / FAQ', priority: 'low' },
      { title: 'Notify existing users', priority: 'medium' },
      { title: 'Monitor error rates post-launch', priority: 'high' },
    ],
  },
  {
    keywords: ['week', 'plan my week', 'weekly'],
    tasks: [
      { title: 'Review last week\'s unfinished tasks', priority: 'medium' },
      { title: 'Pick top 3 priorities for the week', priority: 'high' },
      { title: 'Block focus time on the calendar', priority: 'medium' },
      { title: 'Schedule any calls/meetings needed', priority: 'low' },
    ],
  },
];

const DEFAULT_TASKS = [
  { title: 'Define what "done" looks like for this goal', priority: 'high' },
  { title: 'Break the goal into 3 smaller milestones', priority: 'medium' },
  { title: 'Block time for the first milestone this week', priority: 'medium' },
];

export function generateTaskBreakdown(goalText) {
  const lower = goalText.toLowerCase();
  const match = TEMPLATES.find((t) => t.keywords.some((k) => lower.includes(k)));
  return match ? match.tasks : DEFAULT_TASKS;
}

const MOTIVATION_KEYWORDS = ['unmotivated', 'tired', 'stuck', 'burnt out', 'burned out', 'overwhelmed', 'procrastinat'];
const MOTIVATIONAL_REPLIES = [
  "That's normal -- momentum is easier to find than motivation. Pick the smallest possible next step and just do that one thing.",
  "Try this: set a timer for 10 minutes and work on just one task. You can stop after that if you want, but you usually won't want to.",
  "Overwhelm usually means too many things are competing for 'first.' Want me to help you pick just one priority for right now?",
];

export function isMotivationRequest(text) {
  const lower = text.toLowerCase();
  return MOTIVATION_KEYWORDS.some((k) => lower.includes(k));
}

export function randomMotivationalReply() {
  return MOTIVATIONAL_REPLIES[Math.floor(Math.random() * MOTIVATIONAL_REPLIES.length)];
}

export const SUGGESTED_PROMPTS = [
  'Break down: launch my podcast',
  'Give me a study plan for finals',
  "I'm feeling unmotivated today",
  'Help me plan my week',
];
