import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { BRAND_CONFIG } from '../config/brandConfig';

interface WelcomeExperienceProps {
  onEnter: () => void;
}

export const WelcomeExperience: React.FC<WelcomeExperienceProps> = ({ onEnter }) => {
  const onEnterRef = useRef(onEnter);
  onEnterRef.current = onEnter;

  const [prefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    // Hold orchestrated 4.0s intro sequence, then trigger 1.0s smooth exit transition (~5s total)
    const timer = window.setTimeout(() => {
      onEnterRef.current();
    }, 4000);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 1.025 }
      }
      transition={{ duration: 1.0, ease }}
      className="fixed inset-0 z-50 bg-[#0B0A09] text-[#F7F3EB] flex items-center justify-center px-6 overflow-hidden select-none"
      role="region"
      aria-label="Branding Gal Introduction"
    >
      {/* Subtle luxury warm gold radial lighting */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(196, 154, 69, 0.14) 0%, rgba(11, 10, 9, 0.96) 62%, #0B0A09 100%)',
        }}
        aria-hidden="true"
      />

      {/* Subtle architectural hairline frame */}
      <div
        className="pointer-events-none absolute inset-4 sm:inset-8 border border-[#C49A45]/15 rounded-2xl"
        aria-hidden="true"
      />

      {/* Centerpiece Choreographed Sequence (0–4s) */}
      <div className="relative z-10 max-w-xl w-full flex flex-col items-center text-center">
        {/* 0–1.5s: Branding Gal Logo Centerpiece */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.25, ease }}
          className="p-2 rounded-full border border-[#C49A45]/45 bg-[#141311] shadow-[0_0_50px_rgba(196,154,69,0.12)]"
        >
          <img
            src={BRAND_CONFIG.crestLogoPath}
            alt="Branding Gal Official Logo"
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover"
          />
        </motion.div>

        {/* 1.5–3.0s: Brand Name & Identity */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 1.5, ease }}
          className="mt-8 flex flex-col items-center"
        >
          <div className="w-12 h-px bg-[#C49A45]/60 mb-5" aria-hidden="true" />
          <p className="font-display text-2xl sm:text-4xl font-bold tracking-[0.2em] uppercase text-[#F7F3EB]">
            Branding Gal
          </p>
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.24em] uppercase text-[#C49A45] mt-2.5">
            Creative Branding &amp; Custom Merchandise
          </p>
        </motion.div>

        {/* 3.0–4.0s: Short Brand Statement */}
        <motion.p
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 2.85, ease }}
          className="font-editorial italic text-xl sm:text-2xl text-[#E5D3A8] mt-6"
        >
          Where Ideas Become Brands.
        </motion.p>
      </div>
    </motion.div>
  );
};
