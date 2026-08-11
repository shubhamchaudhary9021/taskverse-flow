import { motion } from 'framer-motion';
import GlassCard from '../ui/GlassCard';
// Reusable card to show one dashboard statistic
export default function StatCard({ icon: Icon, label, value, accent = 'text-brand-cyan', suffix }) {
  return (
    // Simple fade and slide animation when card appears
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      {/* Glass effect card container */}
      <GlassCard className="flex items-center gap-4 p-5">
        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink/[0.05] ${accent}`}>
          <Icon size={20} />
        </div>
        <div>
          <p className="text-xs text-ink-dim">{label}</p>
          <p className="font-mono text-xl font-semibold text-ink">
            {value}
            {suffix && <span className="ml-1 text-xs font-normal text-ink-dim">{suffix}</span>}
          </p>
        </div>
      </GlassCard>
    </motion.div>
  );
}
