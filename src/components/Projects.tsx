import { useState, useEffect, type MouseEvent as ReactMouseEvent } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'motion/react';

import {
  Bot,
  Server,
  NotebookPen,
  Workflow,
  ArrowUpRight,
  Github,
  Sparkles,
  Award,
  X
} from 'lucide-react';

const projects = [
  {
    title: 'AI Chatbot',
    description:
      'An AI-powered conversational chatbot built for quick, helpful responses and practical experimentation with conversational AI.',
    tech: ['Google AI Studio', 'Gemini', 'AI Chatbot'],
    links: {
      github: 'https://github.com/rithul9961-tech',
      live: 'https://aistudio.google.com/apps/drive/1I0qXzjcu0CEljz6N1QTzU-muFRw-xkpi?fullscreenApplet=true&showPreview=true&showAssistant=true'
    },
    icon: <Bot size={24} />
  },
  {
    title: 'Full-Stack .NET Web Application',
    description:
      'Designed, developed, and deployed a Full-Stack .NET solution with ASP.NET Web API as the backend, ASP.NET MVC as the presentation layer, and SQL Server as the relational database. Built robust REST APIs, integrated database operations through optimized SQL queries and stored procedures, and delivered a seamless user experience with responsive web pages, ensuring reliability, maintainability, and performance.',
    tech: ['C#', 'ASP.NET Web API', 'ASP.NET MVC', 'SQL Server'],
    links: {
      github: 'https://github.com/rithul9961-tech',
      live: '#'
    },
    badge: true,
    icon: <Server size={24} />
  },
  {
    title: '.NET WinForms Notes Application with Highly Reliable Data Management and Sales Tracking Model',
    description:
      'Designed and developed a desktop-based Notes Management Application using .NET WinForms, featuring a highly reliable architecture for data storage, retrieval, and management. Implemented functionalities for note organization, search, categorization, and secure data handling. Integrated a sales tracking model to monitor transactions, generate reports, and provide actionable business insights. Focused on performance, usability, and data integrity to deliver a stable and efficient solution for end users.',
    tech: ['C#', '.NET WinForms', 'SQL Server', 'Reporting'],
    links: {
      github: 'https://github.com/rithul9961-tech',
      live: '#'
    },
    icon: <NotebookPen size={24} />
  }
];


const BADGE_SRC = '/badge.webp';
const BADGE_TITLE = 'GenAI .NET Developer – L3';

const confetti = Array.from({ length: 36 }, (_, i) => ({
  left: (i * 29) % 100,
  delay: (i % 9) * 0.07,
  duration: 1.6 + (i % 6) * 0.25,
  size: 5 + (i % 4) * 2,
  drift: ((i % 7) - 3) * 18,
  round: i % 3 !== 0,
}));

function BadgeModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 150, damping: 15 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [12, -12]), { stiffness: 150, damping: 15 });

  const onMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="badge-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[#020617]/85 backdrop-blur-md px-6"
          role="dialog"
          aria-modal="true"
          aria-label={BADGE_TITLE}
        >
          {/* Shower of sparkles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {confetti.map((c, i) => (
              <motion.span
                key={i}
                initial={{ y: -40, opacity: 0 }}
                animate={{ y: '105vh', x: c.drift, opacity: [0, 1, 1, 0], rotate: 360 }}
                transition={{ delay: c.delay, duration: c.duration, ease: 'easeIn' }}
                className={`absolute top-0 bg-emerald-300 ${c.round ? 'rounded-full' : 'rounded-[2px]'}`}
                style={{ left: `${c.left}%`, width: c.size, height: c.size, boxShadow: '0 0 12px rgba(52,211,153,0.9)' }}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.6, y: 40, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: 'spring', stiffness: 220, damping: 18 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex flex-col items-center text-center"
          >
            <div className="absolute inset-0 rounded-full bg-emerald-400/25 blur-[100px] scale-95" />

            {/* 3D tilt frame */}
            <div style={{ perspective: 1000 }} onMouseMove={onMove} onMouseLeave={onLeave}>
              <motion.div
                style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                className="relative w-[78vw] max-w-[460px] aspect-square"
              >
                {/* spinning gradient halo */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
                  className="absolute -inset-[6px] rounded-full"
                  style={{
                    background:
                      'conic-gradient(from 0deg, #10b981, #34d399, #60a5fa, #a78bfa, #34d399, #10b981)',
                    filter: 'blur(1px)',
                  }}
                />
                <div className="absolute -inset-[6px] rounded-full bg-[#020617] scale-[0.985]" />

                {/* dashed orbit ring */}
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ repeat: Infinity, duration: 30, ease: 'linear' }}
                  className="absolute -inset-5 rounded-full border border-dashed border-emerald-300/30"
                />

                {/* photo */}
                <div className="relative w-full h-full rounded-full overflow-hidden shadow-[0_20px_80px_rgba(16,185,129,0.4)]" style={{ transform: 'translateZ(30px)' }}>
                  <img
                    src={BADGE_SRC}
                    alt={BADGE_TITLE}
                    draggable={false}
                    className="w-full h-full object-cover select-none"
                    style={{ imageRendering: 'auto' }}
                  />
                  {/* shine sweep */}
                  <motion.div
                    initial={{ x: '-130%' }}
                    animate={{ x: '130%' }}
                    transition={{ delay: 0.7, duration: 1.4, ease: 'easeInOut', repeat: Infinity, repeatDelay: 3.5 }}
                    className="absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                  />
                  {/* inner glass edge */}
                  <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/25" />
                </div>
              </motion.div>
            </div>

            <div className="relative mt-10 inline-flex items-center gap-2 px-5 py-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 text-xs font-sans tracking-[0.18em] uppercase text-emerald-300">
              <Award size={14} />
              Badge
            </div>
            <h3 className="relative mt-4 text-2xl md:text-4xl font-display font-extrabold tracking-[-0.025em] text-white">
              {BADGE_TITLE}
            </h3>
            <p className="relative mt-2 text-sm text-slate-400">Full-Stack .NET Web Application</p>
            <p className="relative mt-1 text-sm font-medium text-emerald-300">Achievement received from HCLTech</p>
          </motion.div>

          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute top-6 right-6 w-12 h-12 rounded-full border border-white/10 bg-white/[0.05] flex items-center justify-center text-slate-300 hover:text-emerald-300 hover:border-emerald-400/30 transition-all"
          >
            <X size={20} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export default function Projects() {
  const [badgeOpen, setBadgeOpen] = useState(false);

  return (
    <section id="projects" className="relative py-12 px-6 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="aura-bg top-[10%] left-[15%] w-[420px] h-[420px] bg-emerald-500/10" />
        <div className="aura-bg bottom-[10%] right-[15%] w-[420px] h-[420px] bg-emerald-400/10" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 text-xs font-sans tracking-[0.1em] uppercase text-emerald-300 mb-10 pulse-glow"
        >
          <Sparkles size={14} />
          Featured Work
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-[-0.025em] leading-[1.1] uppercase"
        >
          Technical <br />
          <span className="gradient-text">Projects</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.9 }}
          className="max-w-3xl text-base md:text-lg text-slate-400 leading-relaxed mt-10"
        >
          Practical projects spanning full-stack .NET development, desktop
          applications, backend engineering, and AI experimentation.
        </motion.p>

        <motion.a
          href="https://github.com/rithul9961-tech"
          target="_blank"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 0.8 }}
          whileHover={{ y: -5 }}
          className="group mt-10 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-emerald-500 text-black text-[13px] font-sans font-semibold tracking-[0.14em] uppercase hover:bg-emerald-400 hover:shadow-[0_0_35px_rgba(16,185,129,0.35)] transition-all duration-500"
        >
          View GitHub
          <Github size={15} />
        </motion.a>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12 w-full">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.15,
                duration: 0.8
              }}
              whileHover={{
                y: -10,
                scale: 1.02
              }}
              className="group glass-card rounded-[32px] p-8 text-center relative overflow-hidden hover:border-emerald-400/20 hover:bg-emerald-400/[0.03]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10 flex flex-col items-center h-full">
                <div className="w-16 h-16 rounded-2xl bg-emerald-400/5 border border-emerald-400/10 flex items-center justify-center text-emerald-300 mb-7 pulse-glow">
                  {project.icon}
                </div>

                <h3 className="text-xl font-display font-extrabold tracking-[-0.025em] leading-snug text-white mb-4">
                  {project.title}
                </h3>

                <p className="text-sm text-slate-400 leading-relaxed mb-8 flex-grow">
                  {project.description}
                </p>

                <div className="flex flex-wrap justify-center gap-2 mb-8">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-full border border-emerald-400/10 bg-emerald-400/5 text-[11px] font-sans tracking-[0.1em] uppercase text-emerald-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>


                {project.badge && (
                  <div className="w-full mb-8 text-left">
                    <p className="text-xs font-sans tracking-[0.14em] uppercase text-emerald-300 mb-3 text-center">
                      Badge
                    </p>
                    <button
                      type="button"
                      onClick={() => setBadgeOpen(true)}
                      className="group/badge w-full text-left flex items-center gap-4 p-3 pr-5 rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.04] hover:bg-emerald-400/[0.08] hover:border-emerald-400/30 transition-all duration-500"
                    >
                      <img
                        src={BADGE_SRC}
                        alt=""
                        className="w-14 h-14 rounded-full shrink-0 shadow-[0_0_20px_rgba(16,185,129,0.35)] group-hover/badge:scale-110 transition-transform duration-500"
                      />
                      <span className="flex-1 min-w-0">
                        <span className="block text-sm font-semibold text-white leading-snug">
                          {BADGE_TITLE}
                        </span>
                        <span className="block text-[11px] tracking-[0.12em] uppercase text-slate-500 mt-1">
                          Achievement from HCLTech · Click to view
                        </span>
                      </span>
                      <Award size={18} className="text-emerald-300 shrink-0" />
                    </button>
                  </div>
                )}

                <div className="flex items-center justify-center gap-4 pt-6 border-t border-white/5 w-full">
                  <a
                    href={project.links.github}
                    target="_blank"
                    className="text-xs font-sans tracking-[0.14em] uppercase text-slate-500 hover:text-emerald-300 transition-all"
                  >
                    Source
                  </a>

                  {project.links.live !== '#' && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      className="group/link inline-flex items-center gap-2 text-xs font-sans tracking-[0.14em] uppercase text-emerald-300 hover:text-emerald-200 transition-all"
                    >
                      Live
                      <ArrowUpRight
                        size={14}
                        className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform"
                      />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Impact Banner */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="glass-card rounded-[40px] p-10 md:p-14 mt-10 w-full relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 via-transparent to-transparent" />

          <div className="relative z-10 flex flex-col md:flex-row items-center gap-10 md:gap-14 text-center md:text-left">
            <div className="flex flex-col items-center shrink-0">
              <div className="w-16 h-16 rounded-2xl bg-emerald-400/5 border border-emerald-400/10 flex items-center justify-center text-emerald-300 mb-4 pulse-glow">
                <Workflow size={28} />
              </div>
              <div className="text-5xl md:text-6xl font-display font-extrabold tracking-[-0.025em] leading-none gradient-text">
                20+
              </div>
              <div className="text-xs font-sans tracking-[0.1em] uppercase text-emerald-300 mt-3">
                Projects &amp; Workflows
              </div>
            </div>

            <div className="hidden md:block w-px self-stretch bg-white/10" />

            <p className="text-lg md:text-2xl text-slate-300 leading-relaxed font-normal">
              <span className="text-white font-semibold">20+ projects and automated workflows</span>{' '}
              successfully designed, developed, and deployed, driving operational
              efficiency, streamlining business processes, and reducing manual
              effort through scalable automation solutions.
            </p>
          </div>
        </motion.div>
      </div>
      <BadgeModal open={badgeOpen} onClose={() => setBadgeOpen(false)} />
    </section>
  );
}