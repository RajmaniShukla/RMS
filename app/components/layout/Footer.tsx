import { personalInfo } from "@/app/data";

const footerLinks = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#" className="text-xl font-bold text-[var(--text-primary)]">
              {personalInfo.name.split(" ")[0]}<span className="text-indigo-500">.</span>
            </a>
            <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">{personalInfo.tagline}</p>
            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/50">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">Open to opportunities</span>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-widest mb-4">Navigation</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm text-[var(--text-secondary)] hover:text-indigo-500 transition-colors">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-widest mb-4">Connect</h3>
            <ul className="space-y-2">
              {personalInfo.socialLinks.slice(0, 5).map((link) => (
                <li key={link.name}>
                  <a href={link.url} target="_blank" rel="noopener noreferrer"
                    className="text-sm text-[var(--text-secondary)] hover:text-indigo-500 transition-colors inline-flex items-center gap-1">
                    {link.name}
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-widest mb-4">Contact</h3>
            <a href={`mailto:${personalInfo.email}`} className="text-sm text-[var(--text-secondary)] hover:text-indigo-500 transition-colors break-all block">
              {personalInfo.email}
            </a>
            <p className="text-xs text-[var(--text-muted)] mt-3">Amethi, India (Remote-friendly)</p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[var(--text-muted)]">© {currentYear} {personalInfo.name}. All rights reserved.</p>
          <p className="text-sm text-[var(--text-muted)]">Built with <span className="text-red-500">♥</span> using Next.js & Tailwind</p>
        </div>
      </div>
    </footer>
  );
}
