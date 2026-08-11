import { motion } from 'framer-motion';

/**
 * The signature visual motif for TaskVerse: a soft aurora orb drifting behind
 * glass surfaces. Meant to read as "the AI ambiently present," not just a
 * decorative gradient blob -- it recurs later on the AI Assistant page.
 * Respects prefers-reduced-motion via the .animate-none override below (the
 * animation classes are combined with motion-safe: variants in Tailwind).
 */
export default function AuroraBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-base">
      <div className="absolute inset-0 bg-aurora" />
      <motion.div
        className="absolute -top-40 -left-40 h-[32rem] w-[32rem] rounded-full bg-brand-violet/20 blur-3xl motion-reduce:animate-none"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/3 right-0 h-[28rem] w-[28rem] rounded-full bg-brand-cyan/15 blur-3xl motion-reduce:animate-none"
        animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-0 left-1/4 h-[24rem] w-[24rem] rounded-full bg-emerald/10 blur-3xl motion-reduce:animate-none"
        animate={{ x: [0, 40, 0], y: [0, -20, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Subtle grain overlay so glass panels don't look flat */}
      <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay" style={{
        backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'100\' height=\'100\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'2\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")',
      }} />
    </div>
  );
}
