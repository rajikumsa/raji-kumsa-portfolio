import { X, ExternalLink, Globe, Download } from 'lucide-react';

interface DeploymentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DEPLOY_OPTIONS = [
  {
    name: 'Vercel',
    badge: 'Recommended · 1-Click',
    tagline: 'Fastest hosting for React & Vite',
    link: 'https://vercel.com/new',
    buttonText: 'Deploy on Vercel',
    steps: [
      'Log into vercel.com/new with GitHub',
      'Click "Import" next to raji-kumsa-portfolio',
      'Click "Deploy" (Vite build settings are auto-detected)',
    ],
  },
  {
    name: 'GitHub Pages',
    badge: '100% Free · No Extra Account',
    tagline: 'Hosted directly from your existing GitHub repository',
    link: 'https://github.com/rajikumsa/raji-kumsa-portfolio/settings/pages',
    buttonText: 'Open GitHub Pages Settings',
    steps: [
      'Go to repo Settings → Pages',
      'Under Source, select "GitHub Actions"',
      'Publish live directly from your main branch',
    ],
  },
  {
    name: 'Cloudflare Pages',
    badge: 'Unlimited Bandwidth',
    tagline: 'Fast global edge network',
    link: 'https://pages.cloudflare.com',
    buttonText: 'Open Cloudflare Pages',
    steps: [
      'Connect GitHub account at pages.cloudflare.com',
      'Select raji-kumsa-portfolio and choose Vite preset',
      'Click Save & Deploy to publish to .pages.dev',
    ],
  },
  {
    name: 'Render',
    badge: 'Static Site',
    tagline: 'Free cloud hosting with automatic SSL',
    link: 'https://dashboard.render.com',
    buttonText: 'Open Render Dashboard',
    steps: [
      'Click "New +" → "Static Site" on Render',
      'Connect raji-kumsa-portfolio repository',
      'Set Build Command: npm run build, Publish Directory: dist',
    ],
  },
];

export default function DeploymentModal({ isOpen, onClose }: DeploymentModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl bg-[#0b1020] border border-white/15 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-[#040711]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400">
              <Globe size={20} />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Free Deployment Platforms
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Deploy directly from <code className="text-slate-200">rajikumsa/raji-kumsa-portfolio</code>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-xl transition cursor-pointer"
            aria-label="Close dialog"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-left">
          <div className="space-y-3">
            {DEPLOY_OPTIONS.map((opt) => (
              <div
                key={opt.name}
                className="p-4 rounded-xl bg-[#040711]/70 border border-white/[0.08] hover:border-amber-400/40 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-2">
                  <div>
                    <h4 className="text-sm font-bold text-white inline-block mr-2.5">
                      {opt.name}
                    </h4>
                    <span className="text-xs font-medium text-amber-400">
                      {opt.badge}
                    </span>
                  </div>

                  <a
                    href={opt.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white text-white hover:text-[#040711] text-xs font-semibold rounded-lg transition self-start sm:self-auto"
                  >
                    <span>{opt.buttonText}</span>
                    <ExternalLink size={12} />
                  </a>
                </div>

                <p className="text-xs text-slate-400 mb-3">
                  {opt.tagline}
                </p>

                <div className="space-y-1 text-xs text-slate-300 pt-2.5 border-t border-white/[0.06]">
                  {opt.steps.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className="text-amber-400 font-bold tabular-nums">{idx + 1}.</span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-white">
                Manual Archive (Offline Backup)
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Download the complete source files in a single zip package.
              </p>
            </div>
            <a
              href="/portfolio-source.zip"
              download="raji-kumsa-portfolio-updated.zip"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-amber-400 text-[#040711] text-xs font-bold rounded-lg hover:bg-amber-300 transition shrink-0"
            >
              <Download size={13} />
              <span>Download ZIP</span>
            </a>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#040711] border-t border-white/10 flex items-center justify-between">
          <div className="text-[11px] text-slate-400">
            github.com/rajikumsa/raji-kumsa-portfolio
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-lg transition cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
