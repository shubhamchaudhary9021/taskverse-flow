import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import { useUser } from '../../contexts/UserContext';
import { motivationalQuoteForToday } from '../../utils/productivity';

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export default function WelcomeCard() {
  const { currentUser } = useUser();
  const firstName = currentUser?.name?.split(' ')[0] ?? 'there';

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <GlassCard glow className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink">
            {greeting()}, {firstName}
          </h1>
          <div className="mt-2 flex items-start gap-2 text-sm text-ink-dim">
            <Quote size={14} className="mt-0.5 shrink-0 text-brand-violet" />
            <span>{motivationalQuoteForToday()}</span>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}
