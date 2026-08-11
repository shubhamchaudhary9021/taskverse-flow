import { motion } from 'framer-motion';
import { Coins } from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';
import { useGamification } from '../contexts/GamificationContext';
import { useRewards } from '../contexts/RewardsContext';
import { REWARDS } from '../data/rewardsData';

export default function Rewards() {
  const { coins } = useGamification();
  const { buyReward, purchases } = useRewards();

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-5xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink">Reward Shop</h1>
          <p className="text-sm text-ink-dim">Spend the coins you've earned on a little treat.</p>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-base-border bg-ink/[0.04] px-4 py-2 font-mono text-sm text-amber">
          <Coins size={16} /> {coins}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {REWARDS.map((reward) => {
          const canAfford = coins >= reward.cost;

          return (
            <GlassCard key={reward.id} className="flex flex-col items-center p-5 text-center">
              <span className="text-3xl">{reward.icon}</span>
              <p className="mt-3 font-medium text-ink">{reward.title}</p>
              <p className="mt-1 text-xs text-ink-dim">{reward.description}</p>
              <p className="mt-3 font-mono text-sm text-amber">{reward.cost} coins</p>
              <Button
                variant={canAfford ? 'primary' : 'outline'}
                disabled={!canAfford}
                onClick={() => buyReward(reward)}
                className="mt-4 w-full !py-2 text-sm disabled:opacity-40"
              >
                {canAfford ? 'Buy' : 'Not enough coins'}
              </Button>
            </GlassCard>
          );
        })}
      </div>

      {/* purchase history -- simple list, newest first */}
      {purchases.length > 0 && (
        <GlassCard className="p-5">
          <h3 className="mb-3 text-sm font-semibold text-ink">Purchase history</h3>
          <ul className="space-y-2">
            {purchases.map((p) => (
              <li key={p.id} className="flex items-center justify-between text-sm">
                <span className="text-ink-dim">{p.title}</span>
                <span className="font-mono text-xs text-ink-dim">-{p.cost} coins</span>
              </li>
            ))}
          </ul>
        </GlassCard>
      )}
    </motion.div>
  );
}