import { motion } from 'motion/react';

import {
  User,
  Code2,
  Cloud,
  BrainCircuit,
  Sparkles
} from 'lucide-react';

const coreFocus = [
  {
    icon: <Code2 size={20} />,
    label: '.NET Development'
  },
  {
    icon: <Cloud size={20} />,
    label: 'AWS & Cloud Solutions'
  },
  {
    icon: <BrainCircuit size={20} />,
    label: 'AI & Data Science'
  },
];

export default function About() {

  return (
    <section
      id="about"
      className="relative py-12 px-6 overflow-hidden"
    >

      {/* Background Aura */}
      <div className="absolute inset-0 pointer-events-none">

        <div className="aura-bg top-[10%] left-[20%] w-[350px] h-[350px] bg-emerald-500/10" />

        <div className="aura-bg bottom-[10%] right-[20%] w-[350px] h-[350px] bg-emerald-400/10" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10 flex flex-col items-center text-center">

        {/* Top Badge */}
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
          Executive Vision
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
          Developing <br />

          <span className="gradient-text">
            Intelligent Ecosystems
          </span>
        </motion.h2>

        {/* Description */}
        <motion.div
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
            delay: 0.2,
            duration: 0.9
          }}
          className="space-y-6 text-slate-400 text-base md:text-lg font-normal leading-relaxed mt-10 max-w-3xl"
        >
          <p>
            I’m a Software Engineer with a strong focus on Full-Stack .NET development, scalable enterprise architectures, AWS cloud solutions, and intelligent digital experiences.
          </p>

          <p>
            Passionate about engineering reliable, high-performance applications using .NET, SQL Server, AWS, and AI-enabled technologies while continuously adopting modern software engineering practices.
          </p>
        </motion.div>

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

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 via-transparent to-transparent" />

          <div className="relative z-10 flex flex-col items-center text-center">

            {/* Icon */}
            <div className="w-20 h-20 rounded-3xl bg-emerald-400/5 border border-emerald-400/10 flex items-center justify-center mb-8 pulse-glow">

              <User
                size={34}
                className="text-emerald-300"
              />
            </div>

            {/* Subheading */}
            <h3 className="text-3xl md:text-5xl font-display font-extrabold tracking-[-0.025em] leading-tight mb-6">
              Building Future-Ready <br />
              Software Experiences
            </h3>

            <p className="max-w-2xl text-slate-400 leading-relaxed mb-12">
              Focused on creating scalable enterprise software, AWS cloud-native systems, intelligent applications, and modern engineering solutions with clean architecture and impactful user experiences.
            </p>

            {/* Focus Cards */}
            <div className="grid md:grid-cols-3 gap-5 w-full">

              {coreFocus.map((focus, index) => (

                <motion.div
                  key={focus.label}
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
                    delay: index * 0.15,
                    duration: 0.7
                  }}
                  whileHover={{
                    y: -8,
                    scale: 1.03
                  }}
                  className="glass-card rounded-3xl p-8 text-center hover:border-emerald-400/20 hover:bg-emerald-400/[0.03]"
                >

                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-emerald-400/5 border border-emerald-400/10 flex items-center justify-center mx-auto mb-6 text-emerald-300 pulse-glow">
                    {focus.icon}
                  </div>

                  {/* Label */}
                  <h4 className="text-white font-semibold text-lg mb-3">
                    {focus.label}
                  </h4>

                  {/* Small Text */}
                  <p className="text-xs font-sans tracking-[0.14em] uppercase text-emerald-300">
                    Active Focus
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}