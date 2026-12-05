/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechMarquee from './components/TechMarquee';
import ServicesFan from './components/ServicesFan';
import TechOrbit from './components/TechOrbit';
import Projects from './components/Projects';
import AboutExperience from './components/AboutExperience';
import Contact from './components/Contact';
import CVModal from './components/CVModal';
import DeploymentModal from './components/DeploymentModal';
import ScrollProgressBar from './components/ScrollProgressBar';
import rajiPortrait from './assets/images/raji_portrait.jpg';
import rajiCutout from './assets/images/raji_cutout.webp';
import { PERSONAL_INFO } from './data';
import { Download } from 'lucide-react';

export default function App() {
  const [isCVOpen, setIsCVOpen] = useState(false);
  const [isDeployModalOpen, setIsDeployModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#040711] text-slate-200 antialiased selection:bg-amber-400/25 selection:text-amber-300">
      <ScrollProgressBar />

      {/* Strict 3-Zone Top Bar */}
      <Navbar onOpenCV={() => setIsCVOpen(true)} />

      {/* Focused, Kinetic Portfolio Flow */}
      <main>
        <Hero onOpenCV={() => setIsCVOpen(true)} profilePic={rajiCutout} />
        <TechMarquee />
        <ServicesFan />
        <TechOrbit />
        <Projects />
        <AboutExperience onOpenCV={() => setIsCVOpen(true)} />
        <Contact />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#040711] text-slate-400 py-10 border-t border-white/[0.08]">
        <div className="max-w-[1220px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-slate-400">
            &copy; {new Date().getFullYear()} Raji Kumsa. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-amber-400 transition-colors">
              {PERSONAL_INFO.email}
            </a>
            <span aria-hidden="true" className="text-white/20">·</span>
            <button
              onClick={() => setIsCVOpen(true)}
              className="text-amber-400 hover:underline cursor-pointer"
            >
              Curriculum Vitae
            </button>
            <span aria-hidden="true" className="text-white/20">·</span>
            <a
              href={PERSONAL_INFO.socials.portfolio}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub Repo
            </a>
            <span aria-hidden="true" className="text-white/20">·</span>
            <a
              href="/portfolio-source.zip"
              download="raji-kumsa-portfolio-updated.zip"
              className="hover:text-amber-400 transition-colors inline-flex items-center gap-1"
            >
              <Download size={12} />
              <span>Source ZIP</span>
            </a>
            <span aria-hidden="true" className="text-white/20">·</span>
            <button
              onClick={() => setIsDeployModalOpen(true)}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Deploy Guide
            </button>
          </div>
        </div>
      </footer>

      <CVModal isOpen={isCVOpen} onClose={() => setIsCVOpen(false)} profilePic={rajiPortrait} />
      <DeploymentModal isOpen={isDeployModalOpen} onClose={() => setIsDeployModalOpen(false)} />
    </div>
  );
}
