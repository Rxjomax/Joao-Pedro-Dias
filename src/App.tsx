/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ForWhomSection } from './components/ForWhomSection';
import { AboutSection } from './components/AboutSection';
import { ProcessSection } from './components/ProcessSection';
import { UnifiedActionProofMapSection } from './components/UnifiedActionProofMapSection';
import { SocialPublicationsFeed } from './components/SocialPublicationsFeed';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/ClosingCtaAndFooter';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => {
      setMapsQuotaExceeded(true);
    };
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#1E2A24] paper-grain">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-[60] shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-3 focus:rounded-full focus:bg-[#1E2A24] focus:text-[#F7F5F0] focus:text-sm focus:font-medium"
      >
        Pular para o conteúdo principal
      </a>

      <Header />

      <main id="conteudo-principal">
        <HeroSection />
        <ForWhomSection />
        <AboutSection />
        <ProcessSection />
        <UnifiedActionProofMapSection />
        <SocialPublicationsFeed />
        <FaqSection />
        <Footer />
      </main>

      <FloatingWhatsApp />
    </div>
  );
}
