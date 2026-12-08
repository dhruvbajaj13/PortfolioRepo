'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, X } from 'lucide-react';
import { useTactileSound } from '@/hooks/useTactileSound';

interface TerminalLine {
  id: string;
  type: 'cmd' | 'out' | 'accent';
  text: string;
}

const INITIAL_LINES: TerminalLine[] = [
  { id: '1', type: 'accent', text: 'dhruvOS v2.6 — Interactive Developer Shell' },
  { id: '2', type: 'out', text: 'Type "help" to list commands, or try "whoami", "ls projects", "sudo hire dhruv".' },
];

export function InteractiveTerminalModal() {
  const { playClick, playPop, playWhoosh } = useTactileSound();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_LINES);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOpen = () => {
      playWhoosh();
      setIsOpen(true);
    };
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;
      if (e.key === '`' && !isInput && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        playWhoosh();
        setIsOpen((prev) => !prev);
      } else if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener('open-terminal', handleOpen);
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('open-terminal', handleOpen);
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, playWhoosh]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isOpen]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [lines]);

  const appendOut = (cmd: string, outputs: { text: string; type?: 'out' | 'accent' }[]) => {
    const now = Date.now();
    setLines((prev) => [
      ...prev,
      { id: `c-${now}`, type: 'cmd', text: cmd },
      ...outputs.map((o, i) => ({
        id: `o-${now}-${i}`,
        type: o.type || 'out',
        text: o.text,
      })),
    ]);
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    playClick();
    setHistory((prev) => [cmd, ...prev]);
    setHistoryIdx(-1);
    setInput('');

    const lower = cmd.toLowerCase();

    if (lower === 'clear') {
      setLines([]);
      return;
    }

    if (lower === 'exit' || lower === 'quit') {
      setIsOpen(false);
      return;
    }

    if (lower === 'help') {
      appendOut(cmd, [
        { text: 'Available commands:', type: 'accent' },
        { text: '  whoami            — Engineer bio & current focus' },
        { text: '  ls projects       — List flagship shipped builds' },
        { text: '  cat skills.json   — Core tech stack & AI tools' },
        { text: '  stats             — LeetCode Knight & CP streak' },
        { text: '  socials           — GitHub, LinkedIn & Email' },
        { text: '  resume            — Open Résumé PDF' },
        { text: '  overdrive         — Toggle Matrix / Overdrive mode' },
        { text: '  sudo hire dhruv   — Unlock recruiter easter egg' },
        { text: '  clear | exit      — Clear screen or close shell' },
      ]);
      return;
    }

    if (lower === 'whoami') {
      appendOut(cmd, [
        { text: 'Dhruv Bajaj — Full-Stack & GenAI Engineer | LeetCode Knight (1951)', type: 'accent' },
        { text: 'Building high-craft web systems, agentic RAG pipelines & scalable backends.' },
      ]);
      return;
    }

    if (lower === 'ls projects' || lower === 'ls') {
      appendOut(cmd, [
        { text: 'drwxr-xr-x  splitr/          AI Expense Splitting (Next.js, Convex, Gemini)', type: 'accent' },
        { text: 'drwxr-xr-x  rag-ai-agent/    Agentic RAG + Web Search (LangGraph, Pinecone)' },
        { text: 'drwxr-xr-x  codecraft/       SaaS Cloud IDE (Monaco, Convex, Razorpay)' },
        { text: 'drwxr-xr-x  stock-analyzer/  Real-Time Equity & RSI/MACD Charts' },
        { text: 'drwxr-xr-x  synthex/         Manifest V3 AI Chrome Extension' },
        { text: 'drwxr-xr-x  cleancity/       Smart Waste IoT Telemetry Platform' },
      ]);
      return;
    }

    if (lower === 'cat skills.json' || lower === 'skills') {
      appendOut(cmd, [
        { text: '{' },
        { text: '  "frontend": ["Next.js", "React", "TypeScript", "Tailwind", "Three.js"],' },
        { text: '  "backend": ["Node.js", "FastAPI", "Python", "Convex", "MongoDB"],' },
        { text: '  "ai_rag": ["LangChain", "LangGraph", "Pinecone", "Gemini", "Groq"]' },
        { text: '}' },
      ]);
      return;
    }

    if (lower === 'stats') {
      appendOut(cmd, [
        { text: 'LeetCode: Knight · 1951 Rating (Top 3%) · 1,100+ DSA Solved', type: 'accent' },
        { text: 'Streak: 365-day consecutive coding streak' },
      ]);
      return;
    }

    if (lower === 'socials') {
      appendOut(cmd, [
        { text: 'GitHub:   https://github.com/dhruvbajaj13' },
        { text: 'LinkedIn: https://linkedin.com/in/dhruvbajaj13' },
        { text: 'Email:    d4bajaj@gmail.com' },
      ]);
      return;
    }

    if (lower === 'resume') {
      window.open('/DhruvBajaj_Resume.pdf', '_blank', 'noopener,noreferrer');
      appendOut(cmd, [{ text: 'Opening /DhruvBajaj_Resume.pdf...', type: 'accent' }]);
      return;
    }

    if (lower === 'overdrive') {
      playPop();
      window.dispatchEvent(new CustomEvent('toggle-overdrive'));
      appendOut(cmd, [{ text: '⚡ Overdrive mode toggled!', type: 'accent' }]);
      return;
    }

    if (lower === 'sudo hire dhruv') {
      playPop();
      window.dispatchEvent(new CustomEvent('celebrate-confetti'));
      appendOut(cmd, [
        { text: '[sudo] password for recruiter: ********', type: 'accent' },
        { text: '✓ Access granted! Copying d4bajaj@gmail.com & launching celebration...' },
      ]);
      navigator.clipboard?.writeText('d4bajaj@gmail.com').catch(() => {});
      return;
    }

    appendOut(cmd, [{ text: `zsh: command not found: ${cmd}. Type "help" for options.` }]);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[95] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl bg-[#0a0a0c]/95 border border-white/15 shadow-[0_25px_70px_rgba(0,0,0,0.85)] overflow-hidden font-mono"
          >
            {/* macOS Titlebar */}
            <div className="px-4 py-2.5 bg-white/[0.04] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-3 h-3 rounded-full bg-[#FF5F56] hover:opacity-80"
                  aria-label="Close terminal"
                />
                <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
                <span className="ml-2 text-[11px] text-white/50 flex items-center gap-1.5">
                  <Terminal className="w-3 h-3" />
                  dhruv@portfolio — zsh
                </span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/40 hover:text-white transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div
              ref={bodyRef}
              onClick={() => inputRef.current?.focus()}
              className="h-80 overflow-y-auto p-4 space-y-1.5 text-xs leading-relaxed cursor-text"
            >
              {lines.map((line) => (
                <div
                  key={line.id}
                  className={
                    line.type === 'cmd'
                      ? 'text-white font-semibold'
                      : line.type === 'accent'
                      ? 'text-emerald-400'
                      : 'text-white/70 whitespace-pre-wrap'
                  }
                >
                  {line.type === 'cmd' && (
                    <span className="text-emerald-400 mr-2">dhruv@mac ~ %</span>
                  )}
                  {line.text}
                </div>
              ))}

              {/* Prompt */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  runCommand(input);
                }}
                className="flex items-center gap-2 pt-1"
              >
                <span className="text-emerald-400 shrink-0">dhruv@mac ~ %</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowUp' && history.length > 0) {
                      e.preventDefault();
                      const next = Math.min(historyIdx + 1, history.length - 1);
                      setHistoryIdx(next);
                      setInput(history[next]);
                    } else if (e.key === 'ArrowDown') {
                      e.preventDefault();
                      if (historyIdx <= 0) {
                        setHistoryIdx(-1);
                        setInput('');
                      } else {
                        const next = historyIdx - 1;
                        setHistoryIdx(next);
                        setInput(history[next]);
                      }
                    }
                  }}
                  placeholder="type 'help'..."
                  className="flex-1 bg-transparent text-white outline-none placeholder-white/25"
                  autoComplete="off"
                  spellCheck={false}
                />
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
