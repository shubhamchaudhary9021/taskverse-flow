import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sun, Moon, Menu, X, Sparkles } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import Button from '../ui/Button';
import { ROUTES } from '../../constants/routes';

const LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'AI Assistant', href: '#ai-showcase' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isDark, toggleMode } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 z-50 w-full transition-colors duration-300 ${
        scrolled ? 'glass shadow-glass' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient">
            <Sparkles size={18} className="text-white" />
          </span>
          TaskVerse<span className="text-brand-cyan">AI</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-ink-dim transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={toggleMode}
            aria-label="Toggle color theme"
            className="glass flex h-9 w-9 items-center justify-center rounded-lg text-ink-dim hover:text-ink"
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <Button as={Link} to={ROUTES.LOGIN} variant="ghost" className="!px-4 !py-2 text-sm">Log in</Button>
          <Button as={Link} to={ROUTES.REGISTER} variant="primary" className="!px-4 !py-2 text-sm">Get started</Button>
        </div>

        <button
          type="button"
          className="text-ink md:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="glass md:hidden"
        >
          <div className="flex flex-col gap-4 px-6 py-6">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm text-ink-dim hover:text-ink"
              >
                {link.label}
              </a>
            ))}
            <div className="flex gap-3 pt-2">
              <Button as={Link} to={ROUTES.LOGIN} variant="ghost" className="flex-1 !px-4 !py-2 text-sm">Log in</Button>
              <Button as={Link} to={ROUTES.REGISTER} variant="primary" className="flex-1 !px-4 !py-2 text-sm">Get started</Button>
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
