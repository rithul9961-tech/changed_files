import { motion } from 'motion/react';
import {
  Mail,
  Linkedin,
  Github,
  ArrowUpRight,
  Send
} from 'lucide-react';

const contactMethods = [
  {
    name: 'Email',
    value: 'rithul9961@gmail.com',
    href: 'mailto:rithul9961@gmail.com',
    icon: <Mail size={22} />
  },
  {
    name: 'LinkedIn',
    value: 'rithul-j-roopesh',
    href: 'https://www.linkedin.com/in/rithul-j-roopesh/',
    icon: <Linkedin size={22} />
  },
  {
    name: 'GitHub',
    value: 'rithul9961-tech',
    href: 'https://github.com/rithul9961-tech',
    icon: <Github size={22} />
  }
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-12 px-6 overflow-hidden"
    >
      {/* Background Aura */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="aura-bg top-[10%] left-[20%] w-[450px] h-[450px] bg-emerald-500/10" />
        <div className="aura-bg bottom-[10%] right-[20%] w-[450px] h-[450px] bg-emerald-400/10" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10 flex flex-col items-center text-center">

        {/* Label */}
        <motion.span
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-xs font-sans tracking-[0.22em] uppercase text-emerald-300 mb-6"
        >
          Open For Collaboration
        </motion.span>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-[-0.025em] leading-[1.1] uppercase"
        >
          Let’s Build <br />
          <span className="gradient-text">
            Something Exceptional
          </span>
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="max-w-2xl text-base md:text-lg text-slate-400 font-normal leading-relaxed mt-8"
        >
          Focused on scalable software systems, cloud-driven
          solutions, and AI-powered digital experiences.
          Let’s connect and create impactful projects together.
        </motion.p>

        {/* CTA */}
        <motion.a
          href="mailto:rithul9961@gmail.com"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          whileHover={{ y: -5 }}
          className="group mt-12 px-10 py-4 rounded-full bg-emerald-500 text-black text-[13px] font-sans font-semibold tracking-[0.14em] uppercase hover:bg-emerald-400 hover:shadow-[0_0_40px_rgba(16,185,129,0.35)] transition-all duration-500"
        >
          Send a Message
          <Send
            size={15}
            className="inline ml-2 group-hover:translate-x-1 transition-transform"
          />
        </motion.a>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-5 mt-12 w-full">
          {contactMethods.map((method, index) => (
            <motion.a
              key={method.name}
              href={method.href}
              target="_blank"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.15,
                duration: 0.7
              }}
              whileHover={{
                y: -8,
                scale: 1.02
              }}
              className="group glass-card rounded-[32px] p-8 text-center relative overflow-hidden hover:border-emerald-400/20 hover:bg-emerald-400/[0.03]"
            >
              {/* Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10 flex flex-col items-center">

                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-emerald-400/5 border border-emerald-400/10 flex items-center justify-center text-emerald-300 mb-6 pulse-glow">
                  {method.icon}
                </div>

                {/* Label */}
                <span className="text-[11px] font-sans tracking-[0.14em] uppercase text-slate-500 mb-3">
                  {method.name}
                </span>

                {/* Value */}
                <h3 className="text-lg font-display font-bold text-white break-all group-hover:text-emerald-300 transition-colors duration-500">
                  {method.value}
                </h3>

                {/* Arrow */}
                <ArrowUpRight
                  size={18}
                  className="mt-6 text-slate-600 group-hover:text-emerald-300 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-500"
                />
              </div>
            </motion.a>
          ))}
        </div>

        {/* Bottom Card */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.9 }}
          className="glass-card rounded-[40px] p-10 md:p-14 mt-24 max-w-4xl w-full relative overflow-hidden floating-animation"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 via-transparent to-transparent" />

          <div className="relative z-10 flex flex-col items-center text-center">

            <div className="w-4 h-4 rounded-full bg-emerald-400 mb-6 pulse-glow" />

            <h3 className="text-3xl md:text-5xl font-display font-extrabold tracking-[-0.025em] leading-tight mb-6">
              Ready To Build <br />
              The Next Big Thing?
            </h3>

            <p className="max-w-2xl text-slate-400 leading-relaxed mb-8">
              Whether it’s software engineering, cloud systems,
              AI projects, or modern web experiences —
              let’s collaborate and create something impactful.
            </p>

            <a
              href="mailto:rithul9961@gmail.com"
              className="px-8 py-4 rounded-full bg-emerald-500 text-black text-[13px] font-sans font-semibold tracking-[0.14em] uppercase hover:bg-emerald-400 hover:shadow-[0_0_35px_rgba(16,185,129,0.35)] transition-all duration-500"
            >
              Start Conversation
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}