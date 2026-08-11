import { ListChecks, Flame, BarChart3, Bot, Trophy, Palette } from 'lucide-react';

export const FEATURES = [
  {
    icon: ListChecks,
    title: 'Tasks that adapt to how you work',
    description:
      'Kanban, calendar, or list view of the same data -- switch anytime. Priorities, labels, and due dates stay in sync everywhere.',
  },
  {
    icon: Flame,
    title: 'Habits with real streak pressure',
    description:
      'Daily, weekly, and monthly habits tracked on a heatmap that makes missed days visible -- so streaks actually mean something.',
  },
  {
    icon: Bot,
    title: 'An assistant that drafts your next move',
    description:
      'Describe a goal in plain language and get a task list back, broken into steps you can drop straight onto your board.',
  },
  {
    icon: BarChart3,
    title: 'Analytics that update as you work',
    description:
      'Completion rate, weekly velocity, and habit consistency, charted live from your own activity -- nothing pre-baked.',
  },
  {
    icon: Trophy,
    title: 'Progress that feels like progress',
    description:
      'XP, levels, and achievements tied to what you actually finish, not vanity metrics.',
  },
  {
    icon: Palette,
    title: 'A workspace that matches your eyes',
    description:
      'Dark, light, or system, with an accent color that carries through every chart, badge, and button.',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Priya Nandakumar',
    role: 'Product Designer, Freelance',
    quote:
      'I stopped checking three different apps every morning. Tasks, habits, and the weekly chart all live in one place now.',
  },
  {
    name: 'Marcus Webb',
    role: 'Engineering Manager',
    quote:
      'The AI breakdown feature turned a vague "ship v2" goal into eleven actual tickets in about ten seconds.',
  },
  {
    name: 'Sofia Reyes',
    role: 'Grad Student',
    quote:
      "The habit heatmap is the first tracker that's actually made me not want to break a streak.",
  },
];

export const PRICING_PLANS = [
  {
    name: 'Starter',
    price: 0,
    period: 'forever',
    description: 'For getting your first system running.',
    features: ['Up to 50 active tasks', '3 habit trackers', 'Basic analytics', 'Light & dark themes'],
    cta: 'Start free',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: 12,
    period: 'per month',
    description: 'For people running their whole week through it.',
    features: [
      'Unlimited tasks & habits',
      'Full analytics suite',
      'AI task breakdowns',
      'Achievements & XP tracking',
      'Priority support',
    ],
    cta: 'Start 14-day trial',
    highlighted: true,
  },
  {
    name: 'Team',
    price: 9,
    period: 'per seat / month',
    description: 'For small teams who want shared visibility.',
    features: ['Everything in Pro', 'Shared boards (coming to teams)', 'Admin roles', 'Usage insights'],
    cta: 'Talk to sales',
    highlighted: false,
  },
];

export const FAQS = [
  {
    question: 'Is my data stored anywhere besides my browser?',
    answer:
      "Right now, no -- TaskVerse runs entirely on your device's local storage. Nothing is sent to a server. That also means clearing your browser data will clear your workspace, so use the export feature in Settings if you want a backup.",
  },
  {
    question: 'Does the AI assistant require an internet connection?',
    answer:
      'The assistant in this version runs as a local simulation, so it works offline. A connected, model-backed version is planned for a future release.',
  },
  {
    question: 'Can I move from the free plan to Pro later?',
    answer:
      'Yes. Upgrading keeps every task, habit, and achievement you already have -- nothing resets.',
  },
  {
    question: 'What happens to my streaks if I miss a day?',
    answer:
      "A missed day breaks the streak counter but stays visible on your heatmap, so your history is never erased -- just marked honestly.",
  },
];
