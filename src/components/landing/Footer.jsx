import { Sparkles, Github, Twitter, Linkedin } from 'lucide-react';

const COLUMNS = [
  {
    title: 'Product',
    links: ['Features', 'Pricing', 'AI Assistant', 'Changelog'],
  },
  {
    title: 'Company',
    links: ['About', 'Blog', 'Careers', 'Contact'],
  },
  {
    title: 'Resources',
    links: ['Docs', 'Support', 'Status', 'API'],
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-base-border py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient">
                <Sparkles size={18} className="text-white" />
              </span>
              TaskVerse<span className="text-brand-cyan">AI</span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-ink-dim">
              Tasks, habits, and analytics, orchestrated in one workspace.
            </p>
            <div className="mt-6 flex gap-3">
              {[Github, Twitter, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#top"
                  className="glass flex h-9 w-9 items-center justify-center rounded-lg text-ink-dim hover:text-ink"
                  aria-label="Social link"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-ink">{col.title}</h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#top" className="text-sm text-ink-dim hover:text-ink">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-base-border pt-8 text-xs text-ink-dim sm:flex-row">
          <span>&copy; {new Date().getFullYear()} TaskVerse AI. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#top" className="hover:text-ink">Privacy</a>
            <a href="#top" className="hover:text-ink">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
