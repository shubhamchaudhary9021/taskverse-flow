import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { PRICING_PLANS } from '../../data/landingContent';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';
import { ROUTES } from '../../constants/routes';

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          className="mx-auto max-w-xl text-center"
        >
          <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            Simple pricing, no surprises
          </h2>
          <p className="mt-4 text-ink-dim">Start free. Upgrade only when you outgrow it.</p>
        </motion.div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3 lg:items-end">
          {PRICING_PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard
                glow={plan.highlighted}
                className={`relative flex h-full flex-col p-8 ${
                  plan.highlighted ? 'border-brand-violet/50 lg:scale-105' : ''
                }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-gradient px-3 py-1 text-xs font-medium text-white">
                    Most popular
                  </span>
                )}
                <h3 className="font-display text-xl font-semibold text-ink">{plan.name}</h3>
                <p className="mt-1 text-sm text-ink-dim">{plan.description}</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="font-display font-mono text-4xl font-semibold text-ink">
                    ${plan.price}
                  </span>
                  <span className="text-sm text-ink-dim">/ {plan.period}</span>
                </div>
                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-ink-dim">
                      <Check size={16} className="mt-0.5 shrink-0 text-emerald" />
                      {f}
                    </li>
                  ))}
                </ul>
                {plan.name === 'Team' ? (
                  <Button as="a" href="mailto:sales@taskverse.ai" variant="outline" className="mt-8 w-full">
                    {plan.cta}
                  </Button>
                ) : (
                  <Button as={Link} to={ROUTES.REGISTER} variant={plan.highlighted ? 'primary' : 'outline'} className="mt-8 w-full">
                    {plan.cta}
                  </Button>
                )}
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
