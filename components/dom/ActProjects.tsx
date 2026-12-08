'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ArrowUpRight, Check, Layers, X } from 'lucide-react';

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: string;
  filterCategory: 'ai' | 'fullstack' | 'devtools';
  image: string;
  images?: string[];
  imageLabels?: string[];
  problem: string;
  solution: string;
  features: string[];
  techStack: string[];
  impact?: string;
  github: string;
  liveDemo: string;
  browserUrl?: string;
}

export const PROJECTS_DATA: ProjectItem[] = [
  // ─── Row 1 ───────────────────────────────────────────────────────────
  {
    id: 'splitr',
    title: 'SPLITR – AI Based Expense Splitting Platform',
    tagline: 'AI-Powered Expense Sharing & Bill Splitting',
    category: 'Full-Stack & AI',
    filterCategory: 'fullstack',
    image: '/images/splitr_home.png',
    images: ['/images/splitr_home.png', '/images/splitr_dashboard.png'],
    imageLabels: ['Home', 'Dashboard'],
    browserUrl: 'https://splitr-q9gg.vercel.app',
    problem: 'Manual group expense tracking is error-prone with lost paper receipts, unequal splits, and awkward IOUs.',
    solution: 'Full-stack platform integrating Gemini AI API for automated receipt itemization, Convex and Inngest for background workflows, and minimum-cash-flow graph algorithms to simplify group debt settlement.',
    features: ['AI Receipt Scanner', 'Debt Graph Simplifier', 'Expense Analytics Chart', 'Multi-Payer Tracking'],
    techStack: ['Next.js', 'JavaScript', 'Convex', 'Clerk', 'Inngest', 'Gemini AI API', 'Tailwind CSS', 'shadcn/ui'],
    github: 'https://github.com/dhruvbajaj13/Splitr',
    liveDemo: 'https://splitr-q9gg.vercel.app',
  },
  {
    id: 'rag-agent',
    title: 'RAG AI Agent with Web Search',
    tagline: 'Autonomous Document Intelligence & Live Search',
    category: 'GenAI & Agents',
    filterCategory: 'ai',
    image: '/images/rag_agent.png',
    browserUrl: 'https://github.com/dhruvbajaj13/RAG-Based-AI-Document-Agent',
    problem: 'Standard LLMs hallucinate outdated information and cannot securely reason over proprietary internal documents or live web facts.',
    solution: 'Hybrid agentic RAG system built on LangChain and LangGraph with Pinecone vector embeddings, Groq Llama inference, semantic query routing, and real-time DuckDuckGo search fallback with citations.',
    features: ['Hybrid Vector Retrieval', 'Document Page Citations', 'Live Search Fallback', 'Conversational Memory'],
    techStack: ['Python', 'LangChain', 'LangGraph', 'Pinecone', 'Hugging Face', 'Streamlit', 'Groq', 'Llama', 'FastAPI'],
    github: 'https://github.com/dhruvbajaj13/RAG-Based-AI-Document-Agent',
    liveDemo: 'https://github.com/dhruvbajaj13/RAG-Based-AI-Document-Agent',
  },

  // ─── Row 2 ───────────────────────────────────────────────────────────
  {
    id: 'stock-market-analyser',
    title: 'Stock Market Analyzer',
    tagline: 'Real-Time Equity Analytics & Technical Indicators',
    category: 'FinTech & Analytics',
    filterCategory: 'fullstack',
    image: '/images/stock_analyser.png',
    browserUrl: 'https://stock-market-analyzer-we8x.vercel.app',
    problem: 'Retail investors struggle with fragmented platforms for analyzing real-time stock quotes, candlestick patterns, and technical indicators.',
    solution: 'Modern financial dashboard featuring real-time equity quotes, interactive candlestick charts, automated RSI/MACD indicators, and personalized watchlist tracking.',
    features: ['Real-Time Stock Quotes', 'Candlestick Charts', 'Technical Indicators (RSI/MACD)', 'Watchlist Tracker'],
    techStack: ['Next.js', 'TypeScript', 'MongoDB', 'Nodemailer', 'Express.js', 'Node.js'],
    github: 'https://github.com/dhruvbajaj13/Stock-Market-Analyzer',
    liveDemo: 'https://stock-market-analyzer-we8x.vercel.app/',
  },
  {
    id: 'codecraft',
    title: 'CODECRAFT – SAAS CODE EDITOR AND IDE',
    tagline: 'SaaS Cloud IDE & Multi-Language Runner',
    category: 'Cloud DevTools',
    filterCategory: 'devtools',
    image: '/images/codecraft_home.png',
    images: ['/images/codecraft_home.png', '/images/codecraft_editor.png'],
    imageLabels: ['Home', 'Editor'],
    browserUrl: 'https://code-craft-two-livid.vercel.app',
    problem: 'Local developer environment setups are slow, resource-heavy, and inconvenient for quick multi-language code testing.',
    solution: 'Cloud-based web IDE powered by Monaco Editor, Convex real-time database, Clerk authentication, and Razorpay subscriptions, allowing instant multi-language compilation.',
    features: ['10+ Languages Execution', 'Monaco Code Editor', 'Subscription & Webhooks', 'Custom Editor Themes'],
    techStack: ['Next.js', 'TypeScript', 'Convex', 'Clerk', 'Webhooks', 'Razorpay', 'Tailwind CSS', 'shadcn/ui'],
    github: 'https://github.com/dhruvbajaj13/CodeCraft',
    liveDemo: 'https://code-craft-two-livid.vercel.app',
  },

  // ─── Row 3 ───────────────────────────────────────────────────────────
  {
    id: 'synthex',
    title: 'SYNTHEX AI Chrome Extension',
    tagline: 'AI Web Productivity Chrome Extension',
    category: 'Browser Extensions',
    filterCategory: 'ai',
    image: '/images/synthex.png',
    browserUrl: 'https://github.com/dhruvbajaj13/Synthex',
    problem: 'Constantly switching tabs to prompt AI assistants interrupts reading focus, email drafting, and online research.',
    solution: 'Manifest V3 Chrome Extension providing contextual Gemini AI actions directly on highlighted webpage text with one-click summarization and smart reply drafting.',
    features: ['Contextual Selection Menu', 'Smart Email Drafter', 'One-Click Summarizer', 'Zero Tab Switching'],
    techStack: ['JavaScript', 'Manifest V3', 'Chrome Extension APIs', 'Gemini AI API', 'Tailwind CSS'],
    github: 'https://github.com/dhruvbajaj13/Synthex',
    liveDemo: 'https://github.com/dhruvbajaj13/Synthex',
  },
  {
    id: 'cleancity',
    title: 'CleanCity',
    tagline: 'Smart Waste Management Platform with IoT Telemetry',
    category: 'IoT & Smart Cities',
    filterCategory: 'devtools',
    image: '/images/cleancity_home.png',
    images: ['/images/cleancity_home.png', '/images/cleancity_about.png', '/images/cleancity_dashboard.png'],
    imageLabels: ['Home', 'About', 'Dashboard'],
    browserUrl: 'https://clean-city-sih.vercel.app',
    problem: 'Overflowing municipal bins and unaddressed illegal waste dumping cause severe sanitation hazards and delayed municipal intervention.',
    solution: 'Smart platform connecting citizen waste reporting, gamified token rewards, municipal dispatch routing with Leaflet Maps, and Supabase backend telemetry.',
    features: ['Waste Report Verification', 'Gamified Token Rewards', 'Impact Leaderboard', 'Municipal Dispatch Map'],
    techStack: ['React.js', 'Supabase', 'JavaScript', 'Leaflet Maps', 'Tailwind CSS'],
    github: 'https://github.com/dhruvbajaj13/CleanCity-SIH',
    liveDemo: 'https://clean-city-sih.vercel.app/',
  },
];

function ProjectCardMedia({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  const images = project.images && project.images.length > 1 ? project.images : [project.image];
  const [activeIdx, setActiveIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    if (isHovered || images.length <= 1) return;
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % images.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [images.length, isHovered]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const hasMultiple = images.length > 1;

  return (
    <div
      className="relative w-full h-40 sm:h-auto sm:aspect-[16/9] overflow-hidden bg-[#070709] border-b border-white/8 group/img select-none cursor-pointer flex items-center justify-center rounded-t-2xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      onClick={() => {
        if (hasMultiple) {
          setActiveIdx((prev) => (prev + 1) % images.length);
        }
      }}
    >
      {/* Top Segmented Story Progress Bar for Multi-Image Projects */}
      {hasMultiple && (
        <div className="absolute top-0 left-0 right-0 z-20 flex gap-1 px-3 pt-2 pb-2 bg-gradient-to-b from-black/60 to-transparent pointer-events-none">
          {images.map((_, idx) => (
            <div
              key={idx}
              className="h-[2px] flex-1 bg-white/20 rounded-full overflow-hidden backdrop-blur-sm"
            >
              <div
                className={`h-full bg-white transition-all duration-500 rounded-full ${
                  idx === activeIdx
                    ? 'w-full shadow-[0_0_8px_rgba(255,255,255,0.8)]'
                    : idx < activeIdx
                    ? 'w-full opacity-40'
                    : 'w-0'
                }`}
              />
            </div>
          ))}
        </div>
      )}

      {/* Main Image with Smooth Fade-Scale Reveal Animation - Clean Project UI Only */}
      <AnimatePresence mode="popLayout">
        <motion.img
          key={images[activeIdx]}
          src={images[activeIdx]}
          alt={`${project.title} preview ${activeIdx + 1}`}
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.99 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full object-cover object-top group-hover/img:scale-[1.02] transition-transform duration-500 ease-out"
          loading="lazy"
        />
      </AnimatePresence>

      {/* Interactive Cursor Spotlight Glow Effect */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover/img:opacity-100 transition-opacity duration-500 z-10"
        style={{
          background: `radial-gradient(circle 220px at ${mousePos.x}% ${mousePos.y}%, rgba(255, 255, 255, 0.1), transparent 75%)`,
        }}
      />

      {/* Multi-Image Interactive Indicator Pills */}
      {hasMultiple && (
        <div className="absolute bottom-2.5 right-3 flex items-center gap-1.5 z-20">
          {images.map((img, idx) => {
            const label = project.imageLabels?.[idx] || `View ${idx + 1}`;
            const isActive = idx === activeIdx;
            return (
              <button
                key={img}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIdx(idx);
                }}
                className={`px-2.5 py-0.5 rounded-full text-[9px] font-mono transition-all backdrop-blur-md border ${
                  isActive
                    ? 'bg-white text-black font-bold border-white shadow-[0_0_10px_rgba(255,255,255,0.5)] scale-105'
                    : 'bg-black/75 text-white/60 border-white/15 hover:text-white hover:border-white/40'
                }`}
                title={`Switch to ${label}`}
              >
                {label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

const FILTER_TABS = [
  { id: 'all', label: 'All Projects', count: 6 },
  { id: 'ai', label: 'AI & GenAI', count: 2 },
  { id: 'fullstack', label: 'Full-Stack Apps', count: 2 },
  { id: 'devtools', label: 'Cloud & Systems', count: 2 },
] as const;

export function ActProjects() {
  const [activeTab, setActiveTab] = useState<typeof FILTER_TABS[number]['id']>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = activeTab === 'all'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((p) => p.filterCategory === activeTab);

  return (
    <section id="projects" className="relative bg-transparent pt-8 pb-10 md:pt-14 md:pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="mb-4 sm:mb-6 md:mb-7">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-xs tracking-[0.25em] text-white/40 uppercase mb-2"
          >
            — Selected Works —
          </motion.p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="heading-hover-sweep font-display text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter uppercase leading-none"
            >
              Projects
            </motion.h2>
            <span className="font-mono text-[10.5px] text-white/40 tracking-wider">
              [ 6 Featured Applications · Production Code &amp; Deployed Apps ]
            </span>
          </div>
        </div>

        {/* Category Filter Pills Bar */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-5 sm:mb-6 -webkit-overflow-scrolling-touch">
          {FILTER_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 sm:px-3.5 py-1.5 rounded-full font-mono text-[10.5px] sm:text-[11px] transition-all duration-300 flex items-center gap-1.5 border whitespace-nowrap shrink-0 active:scale-95 ${
                  isActive
                    ? 'bg-white text-black font-bold border-white shadow-[0_0_16px_rgba(255,255,255,0.35)] scale-105'
                    : 'liquid-glass-pill text-white/70 hover:border-white/35 hover:text-white'
                }`}
              >
                <span>{tab.label}</span>
                <span className={`text-[8.5px] sm:text-[9.5px] px-1.5 py-0.2 rounded-full ${
                  isActive ? 'bg-black/20 text-black font-bold' : 'bg-white/10 text-white/40'
                }`}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 3 Rows × 2 Columns Responsive Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj, i) => (
              <motion.div
                key={proj.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.4, delay: (i % 2) * 0.08 }}
                whileHover={{ y: -4 }}
                className="group/card relative rounded-2xl liquid-glass overflow-hidden transition-all duration-300 flex flex-col justify-between"
              >
                {/* Project Screenshot Media directly at the top (No fake search bar/traffic lights) */}
                <ProjectCardMedia
                  project={proj}
                  index={i}
                />

                {/* Compact Card Body */}
                <div className="p-2.5 sm:p-3.5 flex flex-col gap-1.5 sm:gap-2 justify-between flex-1">
                  <div className="space-y-0.5 sm:space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display font-black text-xs sm:text-base text-white tracking-tight uppercase leading-snug">
                        {proj.title}
                      </h3>
                      <span className="font-mono text-[9px] text-white/40 tracking-wider shrink-0 uppercase">
                        0{i + 1}
                      </span>
                    </div>
                    <p className="font-sans text-[11px] sm:text-xs text-white/60 leading-snug sm:leading-relaxed font-light line-clamp-2 sm:line-clamp-none">
                      {proj.tagline}
                    </p>
                  </div>

                  {/* Key Highlights Micro-Chips (2 on mobile, 3 on desktop) */}
                  <div className="flex flex-wrap gap-1">
                    {proj.features.slice(0, 3).map((feat, fIdx) => (
                      <span
                        key={feat}
                        className={`${fIdx >= 2 ? 'hidden sm:inline-flex' : 'inline-flex'} items-center gap-1 px-1.5 sm:px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-[8px] sm:text-[8.5px] font-mono text-white/75`}
                      >
                        <Check className="w-2 h-2 text-emerald-400 shrink-0" />
                        <span>{feat}</span>
                      </span>
                    ))}
                  </div>

                  {/* Tech Stack Badges (4 on mobile, all on desktop) */}
                  <div className="flex flex-wrap gap-1 pt-0.5">
                    {proj.techStack.map((tech, tIdx) => (
                      <span
                        key={tech}
                        className={`${tIdx >= 4 ? 'hidden sm:inline-flex' : 'inline-flex'} px-1.5 py-0.5 rounded-full liquid-glass text-[8px] sm:text-[8.5px] font-mono text-white/60`}
                      >
                        {tech}
                      </span>
                    ))}
                    {proj.techStack.length > 4 && (
                      <span className="sm:hidden px-1.5 py-0.5 rounded-full liquid-glass text-[8px] font-mono text-white/45">
                        +{proj.techStack.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Card Bottom: Deep Dive + GitHub & Live Demo Action Buttons */}
                  <div className="pt-2.5 border-t border-white/8 flex items-center justify-between gap-2 sm:gap-2.5">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(proj)}
                      className="px-3 py-1.5 sm:py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 hover:border-white/30 text-white/75 hover:text-white text-xs font-mono font-medium transition-all duration-200 flex items-center gap-1.5 active:scale-95"
                      title="View Architecture & Deep Dive"
                    >
                      <Layers className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Deep Dive</span>
                    </button>
                    <div className="flex items-center gap-2 sm:gap-2.5 flex-1 sm:flex-initial justify-end">
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn flex-1 sm:flex-initial px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl liquid-glass border border-white/12 hover:border-white/40 text-white/75 hover:text-white hover:bg-white/[0.08] text-xs font-mono font-medium transition-all duration-200 flex items-center justify-center gap-1.5 active:scale-95 shadow-sm"
                      title="View GitHub Repository"
                    >
                      <Github className="w-3.5 h-3.5 text-white/70 group-hover/btn:text-white transition-colors" />
                      <span>Code</span>
                    </a>
                    <a
                      href={proj.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/live flex-1 sm:flex-initial px-4 py-1.5 sm:px-5 sm:py-2 rounded-xl bg-white text-black font-sans font-bold text-xs tracking-tight hover:bg-white/90 hover:shadow-[0_0_20px_rgba(255,255,255,0.35)] transition-all duration-200 flex items-center justify-center gap-1.5 active:scale-95 shadow-sm"
                      title="Open Live Application"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5" />
                    </a>
                    </div>
                  </div>

                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* ─── Project Architecture Deep Dive Modal ─── */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl liquid-glass border border-white/15 bg-[#0a0a0c]/95 shadow-2xl overflow-hidden max-h-[85vh] flex flex-col"
            >
              {/* macOS Header */}
              <div className="px-4 py-3 bg-white/[0.04] border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="w-3 h-3 rounded-full bg-[#FF5F56]"
                    aria-label="Close modal"
                  />
                  <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                  <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
                  <span className="ml-2 text-xs font-mono text-white/60">
                    architecture://{selectedProject.id}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="p-1 text-white/50 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Body */}
              <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-display font-black text-white mt-1">
                    {selectedProject.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/65 mt-1">{selectedProject.tagline}</p>
                </div>

                {/* System Pipeline Flow */}
                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-white/45 mb-2.5">
                    System Flow
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    <span className="px-2.5 py-1 rounded-lg bg-white/[0.07] border border-white/15 text-white">
                      Client UI ({selectedProject.techStack[0]})
                    </span>
                    <span className="text-emerald-400">→</span>
                    <span className="px-2.5 py-1 rounded-lg bg-white/[0.07] border border-white/15 text-white">
                      Core Engine ({selectedProject.techStack[1] || 'API'})
                    </span>
                    <span className="text-emerald-400">→</span>
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-400/15 border border-emerald-400/30 text-emerald-300">
                      {selectedProject.techStack[2] || 'Data / AI Layer'}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-rose-300 mb-1.5">
                      Problem
                    </div>
                    <p className="text-xs text-white/75 leading-relaxed">{selectedProject.problem}</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-emerald-300 mb-1.5">
                      Architecture & Solution
                    </div>
                    <p className="text-xs text-white/75 leading-relaxed">{selectedProject.solution}</p>
                  </div>
                </div>

                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-white/45 mb-2">
                    Key Engineering Highlights
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedProject.features.map((feat) => (
                      <div
                        key={feat}
                        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-white/85"
                      >
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-end gap-2.5">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl liquid-glass border border-white/15 text-xs font-mono text-white hover:bg-white/10 transition-colors flex items-center gap-1.5"
                  >
                    <Github className="w-3.5 h-3.5" />
                    Source Code
                  </a>
                  <a
                    href={selectedProject.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-white text-black text-xs font-bold hover:bg-white/90 transition-colors flex items-center gap-1.5"
                  >
                    Open Live
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
