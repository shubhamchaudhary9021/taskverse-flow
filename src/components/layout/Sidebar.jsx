import { NavLink } from 'react-router-dom';
import { Settings, Sparkles } from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import { NAV_ITEMS } from '../../constants/navItems';

export default function Sidebar() {
  return (
    <aside className="glass fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-base-border px-4 py-6 lg:flex">
      <div className="flex items-center gap-2 px-2 font-display text-lg font-semibold text-ink">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient">
          <Sparkles size={18} className="text-white" />
        </span>
        TaskVerse<span className="text-brand-cyan">AI</span>
      </div>

      <nav className="mt-8 flex-1 space-y-1">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                isActive
                  ? 'bg-brand-violet/15 text-ink border border-brand-violet/30'
                  : 'text-ink-dim hover:bg-ink/5 hover:text-ink'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <NavLink
        to={ROUTES.SETTINGS}
        className={({ isActive }) =>
          `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
            isActive ? 'bg-brand-violet/15 text-ink' : 'text-ink-dim hover:bg-ink/5 hover:text-ink'
          }`
        }
      >
        <Settings size={18} />
        Settings
      </NavLink>
    </aside>
  );
}
