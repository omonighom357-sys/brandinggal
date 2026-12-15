/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { WelcomeExperience } from './components/WelcomeExperience';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BrandIntroSection } from './components/BrandIntroSection';
import { ServicesSection } from './components/ServicesSection';
import { ProductsSection } from './components/ProductsSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessAndValueSection } from './components/ProcessAndValueSection';
import { QuotationSection } from './components/QuotationSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import type { ProductFilterCategory, ServiceCategoryName } from './data/catalog';

export default function App() {
  // Always plays on every fresh document load / browser refresh (no storage suppression)
  const [showWelcome, setShowWelcome] = useState<boolean>(true);

  const [productFilter, setProductFilter] = useState<ProductFilterCategory>('All');
  const [quoteCategory, setQuoteCategory] = useState<ServiceCategoryName>(
    'Custom Bags and Shopping Bags'
  );
  const [quoteReference, setQuoteReference] = useState<string>('');

  useEffect(() => {
    if (showWelcome) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showWelcome]);

  const handleCompleteWelcome = useCallback(() => {
    setShowWelcome(false);
  }, []);

  const handleReplayWelcome = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setShowWelcome(true);
  }, []);

  const scrollToSection = (selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRequestQuote = (
    category?: ServiceCategoryName,
    reference?: string
  ) => {
    if (category) {
      setQuoteCategory(category);
    }
    setQuoteReference(reference || '');
    scrollToSection('#quote');
  };

  const handleExploreService = (filter: ProductFilterCategory) => {
    setProductFilter(filter);
    scrollToSection('#products');
  };

  return (
    <div className="min-h-screen bg-[#F7F3EB] text-[#141413]">
      <AnimatePresence>
        {showWelcome && <WelcomeExperience onEnter={handleCompleteWelcome} />}
      </AnimatePresence>

      <Navbar onRequestQuote={() => handleRequestQuote()} />

      <main>
        <HeroSection
          onExploreWork={() => scrollToSection('#work')}
          onRequestQuote={() => handleRequestQuote()}
        />

        <BrandIntroSection />

        <ServicesSection
          onExploreService={handleExploreService}
          onQuoteService={(category) => handleRequestQuote(category)}
        />

        <ProductsSection
          activeCategory={productFilter}
          onCategoryChange={setProductFilter}
          onRequestQuote={(category, productName) =>
            handleRequestQuote(category, productName)
          }
        />

        <PortfolioSection
          onRequestSimilarQuote={(category, referenceTitle) =>
            handleRequestQuote(category, `Similar to: ${referenceTitle}`)
          }
        />

        <ProcessAndValueSection />

        <QuotationSection
          preselectedCategory={quoteCategory}
          preselectedReference={quoteReference}
        />
      </main>

      <ContactFooterSection
        onRequestQuote={() => handleRequestQuote()}
        onReplayWelcome={handleReplayWelcome}
      />
    </div>
  );
}
