import { motion } from 'motion/react';

import {
  Building2,
  Sparkles,
  ArrowUpRight,
  Globe,
  Code2
} from 'lucide-react';

const tech = ['AWS', '.NET', 'React', 'SQL Server', 'AI-Powered Tools'];

export default function IPFProjects() {
  return (
    <section id="ipf" className="relative py-12 px-6 overflow-hidden">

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
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 text-xs font-sans tracking-[0.1em] uppercase text-emerald-300 mb-8 pulse-glow"
        >
          <Sparkles size={14} />
          International Personal Finance
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-[-0.025em] leading-[1.1] uppercase"
        >
          <span className="gradient-text">Projects</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6 mt-10 w-full text-left">

          {/* About IPF */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            whileHover={{ y: -8 }}
            className="group glass-card rounded-[32px] p-8 md:p-10 relative overflow-hidden flex flex-col hover:border-emerald-400/20 hover:bg-emerald-400/[0.03]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 via-transparent to-transparent" />

            <div className="relative z-10 flex flex-col h-full">
              <div className="w-16 h-16 rounded-2xl bg-emerald-400/5 border border-emerald-400/10 flex items-center justify-center text-emerald-300 mb-6 pulse-glow">
                <Building2 size={26} />
              </div>

              <p className="text-xs font-sans tracking-[0.14em] uppercase text-emerald-300 mb-3">
                About the Organization
              </p>

              <h3 className="text-2xl md:text-3xl font-display font-extrabold tracking-[-0.025em] leading-snug text-white mb-5">
                International Personal Finance (IPF)
              </h3>

              <p className="text-slate-400 leading-relaxed mb-8 flex-grow">
                International Personal Finance (IPF) is a leading international
                consumer lending and financial services organization that provides
                responsible credit products and digital financial solutions across
                multiple countries. Through its commitment to innovation and
                customer-centric services, IPF delivers accessible financial
                solutions to millions of customers worldwide.
              </p>

              <a
                href="https://www.ipfin.co.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="group/link self-start inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-emerald-500 text-black text-[13px] font-sans font-semibold tracking-[0.14em] uppercase hover:bg-emerald-400 hover:shadow-[0_0_35px_rgba(16,185,129,0.35)] transition-all duration-500"
              >
                <Globe size={15} />
                www.ipfin.co.uk
                <ArrowUpRight
                  size={15}
                  className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform"
                />
              </a>
            </div>
          </motion.div>

          {/* My Contribution */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.8 }}
            whileHover={{ y: -8 }}
            className="group glass-card rounded-[32px] p-8 md:p-10 relative overflow-hidden flex flex-col hover:border-emerald-400/20 hover:bg-emerald-400/[0.03]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 via-transparent to-transparent" />

            <div className="relative z-10 flex flex-col h-full">
              <div className="w-16 h-16 rounded-2xl bg-emerald-400/5 border border-emerald-400/10 flex items-center justify-center text-emerald-300 mb-6 pulse-glow">
                <Code2 size={26} />
              </div>

              <p className="text-xs font-sans tracking-[0.14em] uppercase text-emerald-300 mb-3">
                My Contribution
              </p>

              <h3 className="text-2xl md:text-3xl font-display font-extrabold tracking-[-0.025em] leading-snug text-white mb-5">
                Building for the IPF Ecosystem
              </h3>

              <p className="text-slate-400 leading-relaxed mb-8 flex-grow">
                Through my experience working within the IPF ecosystem, I have
                contributed to the development, maintenance, and enhancement of
                enterprise-grade applications, cloud-enabled solutions, automation
                workflows, and customer-facing platforms. Leveraging AWS, .NET,
                React, SQL Server, and AI-powered tools, I have helped build
                scalable, reliable, and high-performance solutions that support
                critical business operations and digital transformation
                initiatives.
              </p>

              <div className="flex flex-wrap gap-2">
                {tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1.5 rounded-full border border-emerald-400/10 bg-emerald-400/5 text-[11px] font-sans tracking-[0.1em] uppercase text-emerald-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
