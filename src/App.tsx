/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ForWhomSection } from './components/ForWhomSection';
import { AboutSection } from './components/AboutSection';
import { ProcessSection } from './components/ProcessSection';
import { ReviewsSection } from './components/ReviewsSection';
import { FaqSection } from './components/FaqSection';
import { ClosingCtaAndFooter } from './components/ClosingCtaAndFooter';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#1E2A24] paper-grain">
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
        <ReviewsSection />
        <FaqSection />
        <ClosingCtaAndFooter />
      </main>

      <FloatingWhatsApp />
    </div>
  );
}
