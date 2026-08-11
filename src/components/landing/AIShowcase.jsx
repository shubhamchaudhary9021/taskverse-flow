import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Sparkles, User } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

const SCRIPT = [
  { from: 'user', text: 'Help me plan launching my podcast next month.' },
  {
    from: 'ai',
    text: "Here's a 5-step plan: pick a name & cover art, record 3 pilot episodes, choose a host (Spotify/Anchor), write show notes, and schedule a release date.",
  },
  { from: 'user', text: 'Turn that into tasks with due dates.' },
  { from: 'ai', text: 'Done -- added 5 tasks to your board, spaced across the next 3 weeks with reminders.' },
];

function useTypedScript(script, active) {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (!active) return undefined;
    setVisibleCount(0);
    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setVisibleCount(i);
      if (i >= script.length) clearInterval(interval);
    }, 1400);
    return () => clearInterval(interval);
  }, [active, script]);

  return visibleCount;
}

export default function AIShowcase() {
  const [inView, setInView] = useState(false);
  const visibleCount = useTypedScript(SCRIPT, inView);

  return (
    <section id="ai-showcase" className="relative py-28">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <div className="glass mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-brand-cyan">
            <Sparkles size={14} /> AI Assistant
          </div>
          <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            Describe the goal. Get the plan.
          </h2>
          <p className="mt-4 max-w-md text-ink-dim">
            TaskVerse's assistant turns a one-line goal into a concrete task
            list -- broken into steps, sequenced, and dropped straight onto
            your board. No more staring at a blank task list wondering where
            to start.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px', onViewportEnter: () => setInView(true) }}
          transition={{ duration: 0.6 }}
        >
          <GlassCard glow className="p-5">
            <div className="mb-4 flex items-center gap-2 border-b border-base-border pb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient">
                <Bot size={16} className="text-white" />
              </div>
              <span className="text-sm font-medium text-ink">TaskVerse Assistant</span>
            </div>
            <div className="flex min-h-[260px] flex-col gap-3">
              {SCRIPT.slice(0, visibleCount).map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex items-start gap-2 ${msg.from === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                      msg.from === 'user' ? 'bg-ink/10' : 'bg-brand-gradient'
                    }`}
                  >
                    {msg.from === 'user' ? (
                      <User size={12} className="text-ink-dim" />
                    ) : (
                      <Bot size={12} className="text-white" />
                    )}
                  </div>
                  <p
                    className={`max-w-[80%] rounded-xl px-3 py-2 text-sm ${
                      msg.from === 'user'
                        ? 'bg-ink/[0.08] text-ink'
                        : 'border border-brand-violet/30 bg-brand-violet/10 text-ink-dim'
                    }`}
                  >
                    {msg.text}
                  </p>
                </motion.div>
              ))}
              {inView && visibleCount < SCRIPT.length && (
                <div className="flex items-center gap-1 pl-8">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-cyan [animation-delay:-0.3s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-cyan [animation-delay:-0.15s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-cyan" />
                </div>
              )}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
