import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import AuroraBackground from '../components/ui/AuroraBackground';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen items-center justify-center px-6">
      <AuroraBackground />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <GlassCard className="flex max-w-md flex-col items-center gap-4 px-10 py-14 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-violet/15 border border-brand-violet/30">
            <Compass size={26} className="text-brand-cyan" />
          </div>
          <h1 className="font-display text-3xl font-semibold text-ink">Page not found</h1>
          <p className="text-sm text-ink-dim">
            There's no route at this address. It may have moved, or the link
            might be broken -- head back and try again from there.
          </p>
          <Button as={Link} to="/" variant="primary" className="mt-2">
            Back to home
          </Button>
        </GlassCard>
      </motion.div>
    </div>
  );
}
