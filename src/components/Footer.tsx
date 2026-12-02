import {
  Github,
  Linkedin,
  ArrowUpRight,
  Sparkles
} from 'lucide-react';

export default function Footer() {

  return (
    <footer className="relative py-12 px-6 overflow-hidden">

      {/* Background Aura */}
      <div className="absolute inset-0 pointer-events-none">

        <div className="aura-bg top-[10%] left-[20%] w-[320px] h-[320px] bg-emerald-500/10" />

        <div className="aura-bg bottom-[10%] right-[20%] w-[320px] h-[320px] bg-emerald-400/10" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Main Card */}
        <div className="glass-card rounded-[40px] p-10 md:p-14 relative overflow-hidden">

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 via-transparent to-transparent" />

          <div className="relative z-10 flex flex-col items-center text-center">

            {/* Logo */}
            <div className="mb-8">

              <div className="text-5xl font-display font-extrabold tracking-tighter text-white mb-4">
                RJR<span className="text-emerald-400">.</span>
              </div>

              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 text-xs font-sans tracking-[0.1em] uppercase text-emerald-300 pulse-glow">
                <Sparkles size={14} />
                Engineering The Future
              </div>
            </div>

            {/* Description */}
            <p className="max-w-2xl text-slate-400 leading-relaxed text-base md:text-lg mb-12">
              Focused on building scalable AWS cloud solutions,
              Full-Stack .NET applications, intelligent digital
              experiences, and future-ready software.
            </p>

            {/* Navigation */}
            <div className="flex flex-wrap justify-center gap-6 md:gap-10 mb-12">

              {[
                {
                  label: 'About',
                  href: '#about'
                },
                {
                  label: 'Skills',
                  href: '#skills'
                },
                {
                  label: 'Projects',
                  href: '#projects'
                },
                {
                  label: 'Experience',
                  href: '#experience'
                },
                {
                  label: 'Education',
                  href: '#education'
                },
              ].map((item) => (

                <a
                  key={item.label}
                  href={item.href}
                  className="text-xs font-sans tracking-[0.16em] uppercase text-slate-500 hover:text-emerald-300 transition-all duration-500"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Socials */}
            <div className="flex items-center gap-5 mb-12">

              <a
                href="https://github.com/rithul9961-tech"
                target="_blank"
                className="icon-btn"
              >
                <Github size={18} />
              </a>

              <a
                href="https://www.linkedin.com/in/rithul-j-roopesh-a30a15372"
                target="_blank"
                className="icon-btn"
              >
                <Linkedin size={18} />
              </a>
            </div>

            {/* Bottom CTA */}
            <a
              href="#home"
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-emerald-500 text-black text-[13px] font-sans font-semibold tracking-[0.14em] uppercase hover:bg-emerald-400 hover:shadow-[0_0_35px_rgba(16,185,129,0.35)] transition-all duration-500"
            >
              Back To Top

              <ArrowUpRight
                size={15}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              />
            </a>

            {/* Copyright */}
            <div className="mt-14 pt-8 border-t border-white/5 w-full">

              <p className="text-xs font-sans tracking-[0.16em] uppercase text-slate-600">
                © 2026 Rithul J Roopesh • All Rights Reserved
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}