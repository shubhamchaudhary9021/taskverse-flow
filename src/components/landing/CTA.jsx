import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';
import { ROUTES } from '../../constants/routes';

export default function CTA() {
  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <GlassCard glow className="flex flex-col items-center gap-6 px-8 py-16 text-center">
            <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
              Stop juggling apps. Start finishing things.
            </h2>
            <p className="max-w-md text-ink-dim">
              Set up your first board in under two minutes. Free forever, no
              credit card.
            </p>
            <Button as={Link} to={ROUTES.REGISTER} variant="primary" className="text-base">
              Get started free <ArrowRight size={18} />
            </Button>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
