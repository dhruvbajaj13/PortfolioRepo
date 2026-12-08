'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap } from 'lucide-react';

const KONAMI = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

function launchLightweightConfetti() {
  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.inset = '0';
  canvas.style.width = '100vw';
  canvas.style.height = '100vh';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '9999';
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    canvas.remove();
    return;
  }

  const colors = ['#34d399', '#38bdf8', '#a855f7', '#ffffff', '#fbbf24'];
  const particles = Array.from({ length: 70 }, () => ({
    x: window.innerWidth / 2 + (Math.random() - 0.5) * 160,
    y: window.innerHeight * 0.55,
    vx: (Math.random() - 0.5) * 14,
    vy: -(Math.random() * 11 + 5),
    size: Math.random() * 6 + 3,
    color: colors[Math.floor(Math.random() * colors.length)],
    alpha: 1,
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.2,
  }));

  let frame = 0;
  const tick = () => {
    frame++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.32;
      p.vx *= 0.99;
      p.rot += p.vRot;
      if (frame > 45) p.alpha -= 0.025;
      if (p.alpha > 0 && p.y < canvas.height + 20) {
        alive = true;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      }
    }

    if (alive && frame < 140) {
      requestAnimationFrame(tick);
    } else {
      canvas.remove();
    }
  };

  requestAnimationFrame(tick);
}

export function EasterEggsLayer() {
  const [overdrive, setOverdrive] = useState(false);
  const [banner, setBanner] = useState<string | null>(null);

  const showBanner = useCallback((text: string) => {
    setBanner(text);
    setTimeout(() => setBanner(null), 2800);
  }, []);

  const toggleOverdrive = useCallback(() => {
    setOverdrive((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('overdrive-mode', next);
      showBanner(next ? '⚡ OVERDRIVE MODE ENGAGED' : 'Overdrive Mode Disabled');
      if (next) launchLightweightConfetti();
      return next;
    });
  }, [showBanner]);

  useEffect(() => {
    let idx = 0;

    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (key === KONAMI[idx]) {
        idx++;
        if (idx === KONAMI.length) {
          idx = 0;
          toggleOverdrive();
        }
      } else {
        idx = key === KONAMI[0] ? 1 : 0;
      }
    };

    const onToggle = () => toggleOverdrive();
    const onConfetti = () => {
      launchLightweightConfetti();
      showBanner('🚀 Recruiter Mode Unlocked — Email Copied!');
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('toggle-overdrive', onToggle);
    window.addEventListener('celebrate-confetti', onConfetti);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('toggle-overdrive', onToggle);
      window.removeEventListener('celebrate-confetti', onConfetti);
    };
  }, [toggleOverdrive, showBanner]);

  return (
    <>
      {/* Subtle neon top hairline when Overdrive is active */}
      {overdrive && (
        <div className="fixed top-0 inset-x-0 h-[2px] z-[99] bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-400 shadow-[0_0_12px_#34d399]" />
      )}

      {/* Toast Banner */}
      <AnimatePresence>
        {banner && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-[98] px-4 py-2 rounded-full liquid-glass-pill border border-emerald-400/40 text-xs font-mono text-emerald-300 flex items-center gap-2 shadow-xl"
          >
            <Zap className="w-3.5 h-3.5 text-emerald-400" />
            <span>{banner}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
