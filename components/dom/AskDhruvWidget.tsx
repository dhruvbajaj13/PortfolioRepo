'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Send, ArrowUpRight, Bot, User } from 'lucide-react';
import { useTactileSound } from '@/hooks/useTactileSound';

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  actionLabel?: string;
  actionHref?: string;
  scrollTarget?: string;
}

const QUICK_PROMPTS = [
  'Best AI project?',
  'DSA & CP stats?',
  'Core tech stack?',
  'Open to SDE roles?',
];

function generateDhruvReply(query: string): Omit<ChatMessage, 'id' | 'role'> {
  const q = query.toLowerCase();

  if (q.includes('ai') || q.includes('rag') || q.includes('genai') || q.includes('agent')) {
    return {
      text: "Dhruv's standout AI work includes a Hybrid RAG AI Agent (LangChain, LangGraph, Pinecone, Groq Llama + live DuckDuckGo fallback with citations), SPLITR (Gemini AI receipt scanner + debt graph simplifier), and SYNTHEX (Manifest V3 Chrome Extension with contextual Gemini actions).",
      actionLabel: 'View AI Projects',
      scrollTarget: 'projects',
    };
  }

  if (q.includes('dsa') || q.includes('cp') || q.includes('leetcode') || q.includes('codeforces') || q.includes('rating') || q.includes('stats')) {
    return {
      text: 'Dhruv is a LeetCode Knight (1951 rating, Top 3% globally) with 1,100+ DSA problems solved and a 365-day consecutive streak. He is also active on Codeforces, CodeChef, and GeeksforGeeks.',
      actionLabel: 'Inspect CP Stats',
      scrollTarget: 'cp-stats',
    };
  }

  if (q.includes('stack') || q.includes('tech') || q.includes('skill') || q.includes('framework')) {
    return {
      text: 'Core stack: Next.js, TypeScript, React, Tailwind, Three.js on the frontend; Node.js, FastAPI, Python, Convex, Inngest, MongoDB on the backend; and LangChain, LangGraph, Pinecone, Gemini & Groq for AI engineering.',
      actionLabel: 'Explore Tech Stack',
      scrollTarget: 'skills',
    };
  }

  if (q.includes('hire') || q.includes('intern') || q.includes('sde') || q.includes('job') || q.includes('role') || q.includes('open') || q.includes('contact') || q.includes('email')) {
    return {
      text: 'Yes! Dhruv is actively open to SDE Internships and Full-Time SWE / AI Engineer opportunities. You can reach him directly at d4bajaj@gmail.com or jump to the Contact section.',
      actionLabel: 'Go to Contact',
      scrollTarget: 'contact',
    };
  }

  if (q.includes('splitr') || q.includes('codecraft') || q.includes('stock') || q.includes('cleancity') || q.includes('project')) {
    return {
      text: 'Key shipped builds: SPLITR (AI expense splitter), CodeCraft (SaaS Cloud IDE with 10+ languages & Razorpay), RAG AI Agent, Stock Market Analyzer (RSI/MACD + candlesticks), Synthex Chrome Extension, and CleanCity (IoT Smart Waste Platform).',
      actionLabel: 'Browse All Projects',
      scrollTarget: 'projects',
    };
  }

  if (q.includes('resume') || q.includes('cv')) {
    return {
      text: 'You can view or download Dhruv Bajaj’s latest SDE résumé directly below.',
      actionLabel: 'Open Résumé',
      actionHref: '/DhruvBajaj_Resume.pdf',
    };
  }

  return {
    text: "I'm Dhruv's portfolio AI twin. Ask me about his AI/Full-Stack projects (Splitr, CodeCraft, RAG Agent), LeetCode Knight (1951) stats, core tech stack, or SDE availability!",
    actionLabel: 'Jump to Projects',
    scrollTarget: 'projects',
  };
}

export function AskDhruvWidget() {
  const { playClick, playPop } = useTactileSound();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: "Hey! I'm Dhruv's AI Twin. Ask me anything about his projects, DSA stats, tech stack, or SDE availability.",
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOpen = () => {
      playPop();
      setIsOpen(true);
    };
    window.addEventListener('open-ask-dhruv', handleOpen);
    return () => window.removeEventListener('open-ask-dhruv', handleOpen);
  }, [playPop]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, isOpen]);

  const sendPrompt = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    playClick();
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const reply = generateDhruvReply(trimmed);
      playPop();
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          ...reply,
        },
      ]);
      setIsTyping(false);
    }, 420);
  };

  const handleAction = (msg: ChatMessage) => {
    playClick();
    if (msg.scrollTarget) {
      const el = document.getElementById(msg.scrollTarget);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    } else if (msg.actionHref) {
      window.open(msg.actionHref, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[85] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[370px] rounded-2xl liquid-glass border border-white/15 shadow-2xl overflow-hidden flex flex-col max-h-[480px]"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between bg-white/[0.03]">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-emerald-400/15 border border-emerald-400/30 flex items-center justify-center text-emerald-300">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-white flex items-center gap-1.5">
                    Ask Dhruv AI
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                  <div className="text-[10px] text-white/45 font-mono">Instant Portfolio Twin</div>
                </div>
              </div>
              <button
                onClick={() => {
                  playClick();
                  setIsOpen(false);
                }}
                aria-label="Close AI Twin"
                className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-3.5 space-y-3 text-xs">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'assistant' && (
                    <div className="w-6 h-6 rounded-full bg-white/10 border border-white/10 flex items-center justify-center shrink-0 mt-0.5 text-white/80">
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                  )}
                  <div
                    className={`max-w-[82%] rounded-2xl px-3 py-2 leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-white text-black font-medium rounded-br-sm'
                        : 'bg-white/[0.06] border border-white/10 text-white/85 rounded-bl-sm'
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.actionLabel && (
                      <button
                        onClick={() => handleAction(msg)}
                        className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-300 hover:text-emerald-200 transition-colors"
                      >
                        {msg.actionLabel}
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                  {msg.role === 'user' && (
                    <div className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center shrink-0 mt-0.5 text-white">
                      <User className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-2 text-white/50">
                  <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                  <div className="px-3 py-2 rounded-2xl bg-white/[0.05] border border-white/10 flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-bounce [animation-delay:0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-bounce [animation-delay:0.3s]" />
                  </div>
                </div>
              )}
            </div>

            {/* Quick Prompts */}
            <div className="px-3 pb-2 flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => sendPrompt(prompt)}
                  className="px-2.5 py-1 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-[10px] text-white/75 hover:text-white transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendPrompt(input);
              }}
              className="p-2.5 border-t border-white/10 bg-white/[0.02] flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, DSA, skills..."
                className="flex-1 bg-transparent text-xs text-white placeholder-white/35 outline-none px-2"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="p-2 rounded-xl bg-white text-black hover:bg-white/90 disabled:opacity-35 transition-all"
                aria-label="Send message"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Liquid-Glass Trigger Pill (Matches Site VisionOS Aesthetic) */}
      <motion.button
        whileHover={{ scale: 1.04, y: -1 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => {
          playPop();
          setIsOpen((prev) => !prev);
        }}
        className="group relative flex items-center gap-2.5 px-4 py-2.5 rounded-full liquid-glass-pill border border-white/25 hover:border-white/45 text-xs font-medium text-white shadow-[0_14px_40px_rgba(0,0,0,0.75)] transition-all overflow-hidden"
      >
        {/* Subtle top specular glass sheen */}
        <span className="pointer-events-none absolute inset-x-3 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
        <span className="relative flex items-center justify-center w-5 h-5 rounded-full bg-white/10 border border-white/20">
          <Sparkles className="w-3 h-3 text-white group-hover:rotate-12 transition-transform" />
        </span>
        <span className="font-display tracking-wide text-white/95">Ask AI</span>
        <span className="w-1.5 h-1.5 rounded-full bg-white/75 animate-pulse" />
      </motion.button>
    </div>
  );
}
