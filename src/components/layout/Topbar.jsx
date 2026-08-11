import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, LogOut, Flame, Coins, Zap } from 'lucide-react';
import { useUser } from '../../contexts/UserContext';
import { useTheme } from '../../contexts/ThemeContext';
import { useGamification } from '../../contexts/GamificationContext';
import { NAV_ITEMS } from '../../constants/navItems';
import { ROUTES } from '../../constants/routes';

export default function Topbar() {
  const { currentUser, logout } = useUser();
  const { isDark, toggleMode } = useTheme();
  const { level, xp, xpIntoLevel, xpForNextLevel, coins, streak } = useGamification();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate(ROUTES.HOME);
  };

  return (
    <header className="glass sticky top-0 z-30 flex items-center justify-between border-b border-base-border px-4 py-3 lg:px-8">
      <button
        type="button"
        className="text-ink lg:hidden"
        onClick={() => setMobileOpen(true)}
        aria-label="Open menu"
      >
        <Menu size={22} />
      </button>

      <div className="hidden items-center gap-3 lg:flex">
        <div className="flex items-center gap-1.5 rounded-lg border border-base-border bg-ink/[0.04] px-3 py-1.5 font-mono text-xs text-amber">
          <Flame size={14} /> {streak} day streak
        </div>
        <div className="flex items-center gap-1.5 rounded-lg border border-base-border bg-ink/[0.04] px-3 py-1.5 font-mono text-xs text-brand-cyan">
          <Zap size={14} /> Lvl {level} &middot; {xpIntoLevel}/{xpForNextLevel} XP
        </div>
        <div className="flex items-center gap-1.5 rounded-lg border border-base-border bg-ink/[0.04] px-3 py-1.5 font-mono text-xs text-emerald">
          <Coins size={14} /> {coins}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={toggleMode}
          aria-label="Toggle color theme"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-dim hover:bg-ink/5 hover:text-ink"
        >
          {isDark ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        <NavLink to={ROUTES.PROFILE} className="flex items-center gap-2">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-full font-display text-sm font-semibold text-white"
            style={{ background: currentUser?.avatarColor ?? '#7C5CFC' }}
          >
            {currentUser?.name?.charAt(0)?.toUpperCase() ?? '?'}
          </span>
          <span className="hidden text-sm text-ink sm:inline">{currentUser?.name}</span>
        </NavLink>

        <button
          type="button"
          onClick={handleLogout}
          aria-label="Log out"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-dim hover:bg-ink/5 hover:text-ink"
        >
          <LogOut size={16} />
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.nav
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="glass flex h-full w-64 flex-col px-4 py-6"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="mb-6 self-end text-ink-dim"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
              {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                      isActive ? 'bg-brand-violet/15 text-ink' : 'text-ink-dim'
                    }`
                  }
                >
                  <Icon size={18} />
                  {label}
                </NavLink>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
