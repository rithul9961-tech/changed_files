import { motion } from 'motion/react';
import {
  Download,
  Linkedin,
  Github,
  ArrowUpRight,
  Sparkles
} from 'lucide-react';

const techStack = [
  'AWS', 'C#', '.NET', 'Kiro', 'Claude', 'AI', 'React'
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex items-center justify-center px-6 overflow-hidden pt-32 pb-12"
    >
      {/* Background Auras */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="aura-bg top-[8%] left-[15%] w-[420px] h-[420px] bg-emerald-500/20" />
        <div className="aura-bg bottom-[10%] right-[15%] w-[420px] h-[420px] bg-emerald-400/10" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10 flex flex-col items-center text-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 text-xs font-sans tracking-[0.1em] uppercase text-emerald-300 mb-10 pulse-glow"
        >
          <Sparkles size={14} />
          Software Engineer
        </motion.div>

        {/* Profile Photo */}
<motion.div
  initial={{ opacity: 0, scale: 0.8, y: 20 }}
  animate={{ opacity: 1, scale: 1, y: 0 }}
  transition={{ delay: 0.2, duration: 0.8 }}
  className="relative mb-10"
>

  {/* Rotating Ring */}
  <div className="absolute inset-0 flex items-center justify-center">
    <div className="w-[135px] h-[135px] rounded-full border border-emerald-400/20 rotate-slow" />
  </div>

  {/* Glow */}
  <div className="absolute inset-0 rounded-full bg-emerald-400/20 blur-2xl scale-110" />

  {/* Image */}
  <img
    src="https://github.com/rithul9961-tech.png"
    alt="Rithul J Roopesh"
    className="relative z-10 w-32 h-32 rounded-full object-cover border-4 border-emerald-400/20 shadow-[0_0_40px_rgba(16,185,129,0.35)] floating-animation"
  />
</motion.div>

{/* Heading */}
<motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-3xl md:text-5xl lg:text-[3.25rem] font-title font-extrabold tracking-[-0.02em] leading-[1.08] uppercase max-w-6xl drop-shadow-[0_0_40px_rgba(16,185,129,0.25)]"
        >
          Powering Innovations <br />
          <span className="gradient-text">
            with Artificial Intelligence
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.9 }}
          className="max-w-3xl text-base md:text-lg text-slate-400 font-normal leading-[1.75] mt-8"
        >
          Hi, I’m
          <span className="block mt-3 mb-4 text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-[-0.03em] leading-tight text-white">
            Rithul J Roopesh,
          </span>
          Software Engineer with strong expertise in Amazon Web Services (AWS), Full-Stack .NET development, and AI-driven applications. Experienced in designing, developing, and deploying scalable cloud-native enterprise solutions, intelligent automation workflows, and modern web platforms using AWS, .NET, React, SQL Server, Kiro, and Claude AI. Passionate about leveraging cloud technologies and modern engineering practices to build secure, high-performance, and user-centric applications that solve complex business challenges and deliver measurable business impact.
        </motion.p>

        {/* Tech Stack */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mt-10 max-w-3xl"
        >
          {techStack.map((tech) => (
            <span
              key={tech}
              className="px-4 py-2 rounded-full border border-emerald-400/15 bg-emerald-400/5 text-emerald-300 text-[13px] font-sans tracking-[0.1em] uppercase hover:bg-emerald-400/10 hover:scale-105 transition-all duration-500"
            >
              {tech}
            </span>
          ))}
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex flex-wrap justify-center gap-5 mt-12"
        >
          <motion.a
            href="#contact"
            whileHover={{ y: -5 }}
            className="group px-8 py-4 rounded-full bg-emerald-500 text-black text-[13px] font-sans font-semibold tracking-[0.14em] uppercase hover:bg-emerald-400 hover:shadow-[0_0_35px_rgba(16,185,129,0.35)] transition-all duration-500"
          >
            Collaborate
            <ArrowUpRight
              size={15}
              className="inline ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
            />
          </motion.a>

          <motion.a
            href="/resume.pdf"
            download="Rithul_J_Roopesh_Resume.pdf"
            whileHover={{ y: -5 }}
            className="px-8 py-4 rounded-full border border-white/10 text-white text-[13px] font-sans tracking-[0.14em] uppercase hover:border-emerald-400/30 hover:bg-emerald-400/5 transition-all duration-500"
          >
            <Download size={15} className="inline mr-2" />
            Resume
          </motion.a>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex items-center gap-5 mt-10"
        >
          <a
            href="https://www.linkedin.com/in/rithul-j-roopesh-a30a15372"
            target="_blank"
            className="icon-btn"
          >
            <Linkedin size={18} />
          </a>

          <a
            href="https://github.com/rithul9961-tech"
            target="_blank"
            className="icon-btn"
          >
            <Github size={18} />
          </a>
        </motion.div>

        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="relative mt-12 w-full max-w-4xl floating-animation"
        >
          {/* Rotating Ring */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[105%] h-[105%] border border-emerald-400/10 rounded-[40px] rotate-slow" />
          </div>

          <div className="glass-card rounded-[40px] p-10 md:p-14 relative overflow-hidden">

            <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 via-transparent to-transparent" />

            <div className="relative z-10 flex flex-col items-center text-center">

              <span className="text-xs font-sans tracking-[0.22em] uppercase text-emerald-300 mb-5">
                RJR Intelligence Core
              </span>

              <h3 className="text-3xl md:text-5xl font-display font-extrabold tracking-[-0.025em] leading-tight mb-6">
                Building Intelligent <br />
                Digital Experiences
              </h3>

              <p className="max-w-2xl text-slate-400 leading-relaxed mb-10">
                Combining AWS cloud solutions, full-stack .NET engineering, and AI-driven development to create scalable, high-performance software experiences.
              </p>

              {/* Status Grid */}
              <div className="grid md:grid-cols-3 gap-4 w-full">
                {[
                  'Full Stack Developer',
                  'AWS Developer',
                  'AI Architect'
                ].map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.4 + index * 0.2 }}
                    whileHover={{ y: -6 }}
                    className="glass-card rounded-3xl p-6 text-center hover:border-emerald-400/20 hover:bg-emerald-400/[0.03]"
                  >
                    <div className="w-3 h-3 rounded-full bg-emerald-400 mx-auto mb-4 pulse-glow" />

                    <h4 className="text-white font-semibold">
                      {item}
                    </h4>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}