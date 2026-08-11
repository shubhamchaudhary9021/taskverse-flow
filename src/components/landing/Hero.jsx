import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import Button from '../ui/Button';
import GlassCard from '../ui/GlassCard';
import { ROUTES } from '../../constants/routes';

const MINI_TASKS = [
  { label: 'Draft Q3 retro doc', done: true },
  { label: 'Review PR #482', done: true },
  { label: 'Ship habit heatmap', done: false },
  { label: 'Prep 1:1 notes', done: false },
];

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center pt-28">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-brand-cyan">
            <Sparkles size={14} />
            Now with AI-drafted task breakdowns
          </div>
          <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl">
            Your whole week,
            <br />
            <span className="bg-brand-gradient bg-clip-text text-transparent">orchestrated.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-ink-dim">
            Tasks, habits, and analytics in one workspace -- with an AI assistant
            that turns a vague goal into a real plan, in seconds.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button as={Link} to={ROUTES.REGISTER} variant="primary" className="text-base">
              Get started free <ArrowRight size={18} />
            </Button>
            <Button as="a" href="#ai-showcase" variant="outline" className="text-base">
              See it in action
            </Button>
          </div>
          <p className="mt-4 text-sm text-ink-dim">No credit card required &middot; Free forever plan</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <GlassCard glow className="relative overflow-hidden p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wide text-ink-dim">Today's board</span>
              <span className="font-mono text-xs text-brand-cyan">4 tasks</span>
            </div>
            <div className="space-y-2">
              {MINI_TASKS.map((task, i) => (
                <motion.div
                  key={task.label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex items-center gap-3 rounded-lg border border-base-border bg-ink/[0.03] px-3 py-2.5"
                >
                  <CheckCircle2
                    size={18}
                    className={task.done ? 'text-emerald' : 'text-ink-dim/40'}
                  />
                  <span className={`text-sm ${task.done ? 'text-ink-dim line-through' : 'text-ink'}`}>
                    {task.label}
                  </span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="mt-4 rounded-lg bg-brand-violet/10 border border-brand-violet/30 p-3"
            >
              <div className="flex items-center gap-2 text-xs font-medium text-brand-cyan">
                <Sparkles size={14} /> AI suggestion
              </div>
              <p className="mt-1 text-sm text-ink-dim">
                "Ship habit heatmap" is overdue by 2 days -- want me to split it into 3 smaller steps?
              </p>
            </motion.div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
