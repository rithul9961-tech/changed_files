import { motion } from 'motion/react';

import {
  Database,
  Code2,
  Cloud,
  Layout,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  BrainCircuit,
  Server,
  Award,
  GitBranch,
  Workflow,
  Table2
} from 'lucide-react';

const skills = [
  {
    name: 'AWS',
    icon: <Cloud size={22} />
  },

  {
    name: 'C#',
    icon: <Code2 size={22} />
  },

  {
    name: 'ASP.NET MVC',
    icon: <Layout size={22} />
  },

  {
    name: 'ASP.NET Web API',
    icon: <ShieldCheck size={22} />
  },

  {
    name: '.NET Core',
    icon: <Code2 size={22} />
  },

  {
    name: 'ADO.NET',
    icon: <Database size={22} />
  },

  {
    name: 'MySQL / MSSQL',
    icon: <Database size={22} />
  },

  {
    name: 'Database Normalization',
    icon: <Table2 size={22} />
  },

  {
    name: 'React',
    icon: <Code2 size={22} />
  },

  {
    name: 'JavaScript',
    icon: <Code2 size={22} />
  },

  {
    name: 'HTML / CSS',
    icon: <Layout size={22} />
  },

  {
    name: 'Bootstrap',
    icon: <Layout size={22} />
  },

  {
    name: 'Sitecore CMS',
    icon: <Layout size={22} />
  },

  {
    name: 'Sanity CMS',
    icon: <Layout size={22} />
  },

  {
    name: 'Git & GitHub',
    icon: <GitBranch size={22} />
  },

  {
    name: 'Workflow Automation',
    icon: <Workflow size={22} />
  },

  {
    name: 'AI & Data Science',
    icon: <BrainCircuit size={22} />
  },

  {
    name: 'Generative AI',
    icon: <Sparkles size={22} />
  },

  {
    name: 'Kiro',
    icon: <Sparkles size={22} />
  },

  {
    name: 'Claude',
    icon: <BrainCircuit size={22} />
  }
];

const certifications = [
  { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', icon: <Cloud size={26} />, featured: true },
  { name: 'Claude Certified Developer', issuer: 'Anthropic', icon: <BrainCircuit size={26} />, featured: true },
];

const moreCerts = ['Artificial Intelligence', 'Generative AI Mastermind'];

export default function Skills() {

  return (
    <section
      id="skills"
      className="relative py-12 px-6 overflow-hidden"
    >

      {/* Background Aura */}
      <div className="absolute inset-0 pointer-events-none">

        <div className="aura-bg top-[10%] left-[15%] w-[420px] h-[420px] bg-emerald-500/10" />

        <div className="aura-bg bottom-[10%] right-[15%] w-[420px] h-[420px] bg-emerald-400/10" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10 flex flex-col items-center text-center">

        {/* Badge */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8
          }}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 text-xs font-sans tracking-[0.1em] uppercase text-emerald-300 mb-10 pulse-glow"
        >
          <Sparkles size={14} />
          Technical Stack
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{
            opacity: 0,
            y: 30
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{ once: true }}
          transition={{
            duration: 1
          }}
          className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-[-0.025em] leading-[1.1] uppercase"
        >
          Technological <br />

          <span className="gradient-text">
            Core
          </span>
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{ once: true }}
          transition={{
            delay: 0.2,
            duration: 0.9
          }}
          className="max-w-3xl text-base md:text-lg text-slate-400 leading-relaxed mt-10"
        >
          A continuously evolving technical ecosystem focused
          on backend engineering, cloud systems,
          AI-driven technologies, and modern full-stack
          software development.
        </motion.p>

        {/* Main Card */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.95,
            y: 35
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
            y: 0
          }}
          viewport={{ once: true }}
          transition={{
            duration: 1
          }}
          className="glass-card rounded-[40px] p-10 md:p-14 mt-10 w-full relative overflow-hidden floating-animation"
        >

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 via-transparent to-transparent" />

          <div className="relative z-10 flex flex-col items-center text-center">

            {/* Top Icon */}
            <div className="w-20 h-20 rounded-3xl bg-emerald-400/5 border border-emerald-400/10 flex items-center justify-center mb-8 pulse-glow">

              <Code2
                size={34}
                className="text-emerald-300"
              />
            </div>

            {/* Subheading */}
            <h3 className="text-3xl md:text-5xl font-display font-extrabold tracking-[-0.025em] leading-tight mb-6">
              Building Modern <br />
              Software Ecosystems
            </h3>

            <p className="max-w-2xl text-slate-400 leading-relaxed mb-14">
              Specialized in AWS cloud solutions and Full-Stack .NET engineering, building scalable, secure, and AI-enabled applications through modern software engineering practices.
            </p>

            {/* Skills Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 w-full">

              {skills.map((skill, index) => (

                <motion.div
                  key={skill.name}
                  initial={{
                    opacity: 0,
                    y: 25
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0
                  }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.05,
                    duration: 0.7
                  }}
                  whileHover={{
                    y: -8,
                    scale: 1.03
                  }}
                  className="group glass-card rounded-3xl p-6 text-center hover:border-emerald-400/20 hover:bg-emerald-400/[0.03]"
                >

                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-emerald-400/5 border border-emerald-400/10 flex items-center justify-center mx-auto mb-5 text-emerald-300 pulse-glow">
                    {skill.icon}
                  </div>

                  {/* Name */}
                  <h4 className="text-white font-semibold text-sm md:text-base leading-snug">
                    {skill.name}
                  </h4>

                  {/* Hover Arrow */}
                  <ChevronRight
                    size={14}
                    className="mx-auto mt-4 text-slate-600 opacity-0 group-hover:opacity-100 group-hover:text-emerald-300 transition-all duration-500"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="glass-card rounded-[40px] p-10 md:p-14 mt-10 w-full relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 via-transparent to-transparent" />

          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 text-xs font-sans tracking-[0.1em] uppercase text-emerald-300 mb-8">
              <Award size={14} />
              Certifications
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
              {certifications.map((c) => (
                <motion.div
                  key={c.name}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="glass-card rounded-3xl p-8 flex items-center gap-5 text-left hover:border-emerald-400/20"
                >
                  <div className="w-16 h-16 shrink-0 rounded-2xl bg-emerald-400/5 border border-emerald-400/10 flex items-center justify-center text-emerald-300 pulse-glow">
                    {c.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg leading-snug">{c.name}</h4>
                    <p className="text-xs font-sans tracking-[0.14em] uppercase text-emerald-300/70 mt-2">{c.issuer}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-3 mt-8">
              {moreCerts.map((m) => (
                <span key={m} className="px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] text-xs font-sans text-slate-300">
                  {m}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom Quote */}
        <motion.div
          initial={{
            opacity: 0,
            y: 35
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{ once: true }}
          transition={{
            delay: 0.4,
            duration: 0.9
          }}
          className="glass-card rounded-[40px] p-10 md:p-14 mt-10 max-w-4xl w-full relative overflow-hidden"
        >

          <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 via-transparent to-transparent" />

          <div className="relative z-10 flex flex-col items-center text-center">

            <div className="w-4 h-4 rounded-full bg-emerald-400 mb-6 pulse-glow" />

            <blockquote className="text-xl md:text-3xl font-quote font-normal uppercase tracking-[0.04em] leading-snug gradient-text not-italic">
              "Technology becomes powerful when engineering, creativity, and intelligence evolve together."
            </blockquote>
          </div>
        </motion.div>
      </div>
    </section>
  );
}