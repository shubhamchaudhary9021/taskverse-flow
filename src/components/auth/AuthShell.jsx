import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';// Import Sparkles icon
// Import custom UI components
import AuroraBackground from '../ui/AuroraBackground';
import GlassCard from '../ui/GlassCard';
// Import application routes
import { ROUTES } from '../../constants/routes';

export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="relative flex min-h-screen items-center justify-center px-6 py-16">
      <AuroraBackground /> {/* Background animation */}
      {/* Page animation when component loads */}
      <motion.div
        initial={{ opacity: 0, y: 16 }} // Start position
        animate={{ opacity: 1, y: 0 }} // End position
        transition={{ duration: 0.5 }}   // Animation duration
        className="w-full max-w-md"
      >

        {/* Logo - Clicking it goes to Home page */}
        <Link to={ROUTES.HOME} className="mb-8 flex items-center justify-center gap-2 font-display text-lg font-semibold text-ink">
        {/* Logo Icon */}
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient">
            <Sparkles size={18} className="text-white" />
          </span>
          {/* Website Name */}
          TaskVerse<span className="text-brand-cyan">AI</span>
        </Link>


{/* Login / Signup Card */}
        <GlassCard glow className="p-8">
          <h1 className="font-display text-2xl font-semibold text-ink">{title}</h1>
          {subtitle && <p className="mt-2 text-sm text-ink-dim">{subtitle}</p>}
          <div className="mt-6">{children}</div>
        </GlassCard>

        {footer && <div className="mt-6 text-center text-sm text-ink-dim">{footer}</div>}
      </motion.div>
    </div>
  );
}
