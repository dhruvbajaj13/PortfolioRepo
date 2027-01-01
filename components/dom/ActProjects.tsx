'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ArrowUpRight, Check } from 'lucide-react';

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
  // ─── 1. MiniRedis ────────────────────────────────────────────────────
  {
    id: 'miniredis',
    title: 'MiniRedis – In-Memory Key-Value Engine',
    tagline: 'Redis-Compatible Database in Core Java (Zero External Libraries)',
    category: 'Systems & Databases',
    filterCategory: 'devtools',
    image: '/images/miniredis_cover.svg',
    browserUrl: 'https://github.com/dhruvbajaj13/MiniRedis',
    problem: 'Understanding concurrent storage engines, persistence, and network protocols requires building beyond high-level frameworks.',
    solution: 'Built a Redis-compatible TCP server in pure Java 17+ implementing RESP parsing, 32 lock-striped shards (HashMap + ReentrantLock), write-ahead logging (WAL) with COMPACT crash recovery, and primary-replica snapshot + stream replication.',
    features: ['32 Lock-Striped Shards', 'WAL & Crash Recovery', 'Primary-Replica Sync', 'MULTI/EXEC & Skip List ZSet'],
    techStack: ['Java 17+', 'TCP / RESP Protocol', 'ReentrantLock', 'Write-Ahead Log', 'Skip List', 'LRU Eviction'],
    github: 'https://github.com/dhruvbajaj13/MiniRedis',
    liveDemo: 'https://github.com/dhruvbajaj13/MiniRedis#readme',
  },

  // ─── 2. RAG AI Agent ─────────────────────────────────────────────────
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

  // ─── 3. SPLITR ───────────────────────────────────────────────────────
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

  // ─── 4. CODECRAFT ────────────────────────────────────────────────────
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
  { id: 'all', label: 'All Projects', count: 4 },
  { id: 'ai', label: 'AI & GenAI', count: 1 },
  { id: 'fullstack', label: 'Full-Stack Apps', count: 1 },
  { id: 'devtools', label: 'Systems & Cloud', count: 2 },
] as const;

export function ActProjects() {
  const [activeTab, setActiveTab] = useState<typeof FILTER_TABS[number]['id']>('all');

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
              [ 4 Featured Applications · Systems, AI &amp; Deployed Apps ]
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

                  {/* Card Bottom: Enhanced GitHub & Live Demo Action Buttons */}
                  <div className="pt-2.5 border-t border-white/8 flex items-center justify-end gap-2 sm:gap-2.5">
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

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom More Projects CTA -> GitHub */}
        <div className="mt-8 sm:mt-10 flex justify-center">
          <a
            href="https://github.com/dhruvbajaj13?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full liquid-glass-pill border border-white/20 hover:border-white/45 text-xs sm:text-sm font-mono text-white/85 hover:text-white shadow-[0_12px_35px_rgba(0,0,0,0.7)] hover:scale-[1.03] active:scale-95 transition-all duration-200"
          >
            <Github className="w-4 h-4 text-white/80 group-hover:text-white transition-colors" />
            <span>For more projects, explore GitHub</span>
            <ArrowUpRight className="w-4 h-4 text-white/60 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </a>
        </div>

      </div>
    </section>
  );
}
