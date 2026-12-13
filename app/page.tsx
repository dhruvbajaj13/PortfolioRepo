'use client';

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import { useLenis } from '@/hooks/useLenis';
import { CustomCursor } from '@/components/dom/CustomCursor';
import { CinematicPreloader } from '@/components/dom/CinematicPreloader';
import { Navigation } from '@/components/dom/Navigation';
import { CommandPalette } from '@/components/dom/CommandPalette';

import { ActHero } from '@/components/dom/ActHero';
import { ActAbout } from '@/components/dom/ActAbout';
import { ActExperience } from '@/components/dom/ActExperience';
import { ActCPStats } from '@/components/dom/ActCPStats';
import { ActAchievements } from '@/components/dom/ActAchievements';
import { ActTechStack } from '@/components/dom/ActTechStack';
import { ActProjects } from '@/components/dom/ActProjects';
import { ActContact } from '@/components/dom/ActContact';
import { StarfieldBackground } from '@/components/dom/StarfieldBackground';
import { ScrollTimelineScrubber } from '@/components/dom/ScrollTimelineScrubber';
import { AskDhruvWidget } from '@/components/dom/AskDhruvWidget';
import { InteractiveTerminalModal } from '@/components/dom/InteractiveTerminalModal';
import { EasterEggsLayer } from '@/components/dom/EasterEggsLayer';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [hasEntered, setHasEntered] = useState(false);
  const [activeScene, setActiveScene] = useState(0);

  // Initialize Lenis smooth scroll
  useLenis();

  // Track active scene in viewport for Navigation scroll-spy
  useEffect(() => {
    const handleScroll = () => {
      const sceneIds = ['hero', 'about', 'experience', 'cp-stats', 'achievements', 'skills', 'projects', 'contact'];
      const scrollPos = window.scrollY + window.innerHeight / 2;

      for (let i = 0; i < sceneIds.length; i++) {
        const el = document.getElementById(sceneIds[i]);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveScene(i);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="relative bg-[#050505] bg-noise min-h-screen text-white overflow-x-hidden selection:bg-white/30 selection:text-[#FFFFFF]">
      {/* Global twinkling starfield — fixed behind entire site */}
      <StarfieldBackground />
      {/* Preloader */}
      <AnimatePresence>
        {isLoading && (
          <CinematicPreloader
            onDissolveStart={() => setHasEntered(true)}
            onComplete={() => {
              setIsLoading(false);
              setHasEntered(true);
              setTimeout(() => window.dispatchEvent(new Event('resize')), 50);
            }}
          />
        )}
      </AnimatePresence>

      {/* Premium Magnetic Cursor */}
      <CustomCursor />

      {/* Global Interactive Command Palette (Cmd+K) */}
      <CommandPalette />

      {/* Interactive AI Twin, Developer Terminal & Easter Eggs */}
      <AskDhruvWidget />
      <InteractiveTerminalModal />
      <EasterEggsLayer />

      {/* Top Floating Pill Navigation */}
      <Navigation activeScene={activeScene} />

      {/* Right-Side Minimalist Scroll Timeline Scrubber */}
      <ScrollTimelineScrubber activeScene={activeScene} />

      {/* Natural Filmlike Continuous Layout (Silky wake-up synced with preloader dissolve) */}
      <motion.div
        initial={{ opacity: 0.3, scale: 0.965, y: 18 }}
        animate={
          hasEntered
            ? { opacity: 1, scale: 1, y: 0 }
            : { opacity: 0.3, scale: 0.965, y: 18 }
        }
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 space-y-6 md:space-y-10 will-change-[opacity,transform]"
      >
        <ActHero />
        <div className="w-full max-w-4xl mx-auto px-6 pointer-events-none">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
        <ActAbout />
        <div className="w-full max-w-4xl mx-auto px-6 pointer-events-none">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
        <ActExperience />
        <div className="w-full max-w-4xl mx-auto px-6 pointer-events-none">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
        <ActCPStats />
        <div className="w-full max-w-4xl mx-auto px-6 pointer-events-none">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
        <ActAchievements />
        <div className="w-full max-w-4xl mx-auto px-6 pointer-events-none">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
        <ActTechStack />
        <div className="w-full max-w-4xl mx-auto px-6 pointer-events-none">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
        <ActProjects />
        <div className="w-full max-w-4xl mx-auto px-6 pointer-events-none">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
        <ActContact />
      </motion.div>
    </main>
  );
}
