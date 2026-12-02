import { motion } from 'motion/react';

import {
  GraduationCap,
  Sparkles,
  School,
  BrainCircuit,
  Trophy
} from 'lucide-react';

const achievements = [
  {
    icon: <BrainCircuit size={22} />,
    title: 'Current Degree',
    subtitle: 'Indian Institute Of Technology, Guwahati',
    description:
      'Bachelor of Science (Honours) in Data Science and Artificial Intelligence',
  },
  {
    icon: <Trophy size={22} />,
    title: 'Higher Secondary Education',
    subtitle: 'GHSS Morazha',
    description: 'Completed Plus Two with 97% score.',
  },

  {
    icon: <School size={22} />,
    title: 'SSLC Education',
    subtitle: 'Central board of Secondary Education',
    description: 'Successfully completed foundational schooling with strong academic performance.',
  },

  
];

export default function Education() {

  return (
    <section
      id="education"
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
          <GraduationCap size={14} />
          Academic Journey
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
          Learning, Building <br />

          <span className="gradient-text">
            And Evolving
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
          Combining academic excellence with practical software
          engineering experience while continuously exploring
          AI, cloud systems, backend development,
          and intelligent digital technologies.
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

            {/* Icon */}
            <div className="w-20 h-20 rounded-3xl bg-emerald-400/5 border border-emerald-400/10 flex items-center justify-center mb-8 pulse-glow">
              <GraduationCap
                size={34}
                className="text-emerald-300"
              />
            </div>

            {/* Subheading */}
            <h3 className="text-3xl md:text-5xl font-display font-extrabold tracking-[-0.025em] leading-tight mb-6">
              Bridging Software <br />
              & Artificial Intelligence
            </h3>

            <p className="max-w-2xl text-slate-400 leading-relaxed mb-14">
              My journey combines academic growth,
              backend engineering, cloud technologies,
              and AI-driven learning to build future-ready
              intelligent systems and impactful software experiences.
            </p>

            {/* Achievement Cards */}
            <div className="grid md:grid-cols-3 gap-5 w-full">

              {achievements.map((item, index) => (

                <motion.div
                  key={item.title}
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
                    {item.icon}
                  </div>

                  {/* Title */}
                  <h4 className="text-white font-semibold text-lg mb-2">
                    {item.title}
                  </h4>

                  {/* Subtitle */}
                  <p className="text-xs font-sans tracking-[0.14em] uppercase text-emerald-300 mb-5">
                    {item.subtitle}
                  </p>

                  {/* Description */}
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Quote Card */}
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
              "The future belongs to engineers who combine intelligence, adaptability, and innovation."
            </blockquote>
          </div>
        </motion.div>
      </div>
    </section>
  );
}