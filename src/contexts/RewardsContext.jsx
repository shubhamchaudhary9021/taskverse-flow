import { createContext, useContext, useMemo, useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import { storageService, STORAGE_KEYS } from '../services/storageService';
import { generateId } from '../utils/id';
import { useGamification } from './GamificationContext';

const RewardsContext = createContext(null);

export function RewardsProvider({ children }) {
  // purchases = history of everything the user has bought
  const [purchases, setPurchases] = useState(() => storageService.get(STORAGE_KEYS.REWARDS_HISTORY, []));
  const { spendCoins } = useGamification();

  // save purchase history whenever it changes
  useEffect(() => {
    storageService.set(STORAGE_KEYS.REWARDS_HISTORY, purchases);
  }, [purchases]);

  // try to buy a reward -- only succeeds if there are enough coins
  const buyReward = useCallback(
    (reward) => {
      const success = spendCoins(reward.cost);

      if (!success) {
        toast.error("Not enough coins for that yet!");
        return false;
      }

      const newPurchase = {
        id: generateId('purchase'),
        rewardId: reward.id,
        title: reward.title,
        cost: reward.cost,
        purchasedAt: new Date().toISOString(),
      };

      setPurchases((prev) => [newPurchase, ...prev]);
      toast.success(`You bought "${reward.title}"! 🎉`);
      return true;
    },
    [spendCoins]
  );

  const value = useMemo(() => ({ purchases, buyReward }), [purchases, buyReward]);

  return <RewardsContext.Provider value={value}>{children}</RewardsContext.Provider>;
}

export function useRewards() {
  const ctx = useContext(RewardsContext);
  if (!ctx) throw new Error('useRewards must be used within a RewardsProvider');
  return ctx;
}