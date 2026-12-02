import { motion } from 'motion/react';

const NAME = 'Rithul J Roopesh'.split('');

const orbit = ['AWS', '.NET', 'C#', 'AI', 'React', 'Claude'];

const particles = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37) % 100,
  top: (i * 53) % 100,
  size: 2 + (i % 3),
  delay: (i % 7) * 0.4,
  duration: 3 + (i % 5),
}));

function status(p: number) {
  if (p < 25) return 'Initializing environment';
  if (p < 50) return 'Provisioning AWS cloud';
  if (p < 75) return 'Compiling .NET solutions';
  if (p < 100) return 'Loading AI models';
  return 'Ready';
}

export default function Preloader({ progress }: { progress: number }) {
  return (
    <motion.div
      key="preloader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      className="fixed inset-0 z-[100] overflow-hidden"
    >
      {/* Curtain halves (slide away on exit) */}
      <motion.div
        exit={{ y: '-100%' }}
        transition={{ duration: 0.9, delay: 0.25, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#020617] border-b border-emerald-400/20"
      />
      <motion.div
        exit={{ y: '100%' }}
        transition={{ duration: 0.9, delay: 0.25, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#020617] border-t border-emerald-400/20"
      />

      {/* Content */}
      <motion.div
        exit={{ opacity: 0, scale: 1.06 }}
        transition={{ duration: 0.35 }}
        className="absolute inset-0 flex flex-col items-center justify-center"
      >
        {/* Grid + glow */}
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'linear-gradient(rgba(16,185,129,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.06) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
            maskImage: 'radial-gradient(circle at center, black 10%, transparent 70%)',
            WebkitMaskImage: 'radial-gradient(circle at center, black 10%, transparent 70%)',
          }}
        />
        <div className="absolute w-[620px] h-[620px] rounded-full bg-emerald-500/10 blur-[140px]" />

        {/* Floating particles */}
        {particles.map((p, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-emerald-300"
            style={{ left: `${p.left}%`, top: `${p.top}%`, width: p.size, height: p.size }}
            animate={{ y: [0, -40, 0], opacity: [0, 0.8, 0] }}
            transition={{ repeat: Infinity, duration: p.duration, delay: p.delay, ease: 'easeInOut' }}
          />
        ))}

        {/* Orbit system */}
        <div className="relative w-80 h-80 flex items-center justify-center">

          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 14, ease: 'linear' }}
            className="absolute w-80 h-80 rounded-full border border-emerald-400/15"
          >
            {orbit.map((label, i) => (
              <div
                key={label}
                className="absolute left-1/2 top-1/2"
                style={{ transform: `rotate(${i * 60}deg) translateX(160px)` }}
              >
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ repeat: Infinity, duration: 14, ease: 'linear' }}
                  style={{ marginLeft: -4 }}
                >
                  <div style={{ transform: `rotate(${-i * 60}deg) translate(-50%, -50%)` }}>
                    <span className="px-3 py-1.5 rounded-full border border-emerald-400/30 bg-[#020617] text-[11px] font-sans font-semibold tracking-wider text-emerald-300 shadow-[0_0_18px_rgba(16,185,129,0.35)] whitespace-nowrap">
                      {label}
                    </span>
                  </div>
                </motion.div>
              </div>
            ))}
          </motion.div>

          <motion.div
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 9, ease: 'linear' }}
            className="absolute w-60 h-60 rounded-full border border-emerald-400/20 border-t-emerald-400/80 border-r-emerald-400/40"
          />

          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 5, ease: 'linear' }}
            className="absolute w-44 h-44 rounded-full border border-dashed border-emerald-400/25"
          />

          <motion.div
            animate={{ scale: [0.85, 1.2, 0.85], opacity: [0.35, 0.9, 0.35] }}
            transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
            className="absolute w-36 h-36 rounded-full bg-emerald-400/20 blur-2xl"
          />

          <motion.div
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: [0.34, 1.56, 0.64, 1] }}
            className="relative w-28 h-28 rounded-full bg-[#04121a] border border-emerald-400/50 shadow-[0_0_70px_rgba(16,185,129,0.45)] flex items-center justify-center"
          >
            <span className="font-display font-extrabold text-4xl tracking-tight text-white">
              RJR<span className="text-emerald-400">.</span>
            </span>
          </motion.div>
        </div>

        {/* Name */}
        <h1 className="mt-10 flex font-display font-extrabold text-3xl md:text-4xl tracking-tight">
          {NAME.map((ch, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.5 + i * 0.045, duration: 0.6, ease: 'easeOut' }}
              className={i > 5 ? 'gradient-text' : 'text-white'}
              style={{ whiteSpace: 'pre' }}
            >
              {ch}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.5em' }}
          animate={{ opacity: 1, letterSpacing: '0.24em' }}
          transition={{ delay: 1.3, duration: 1 }}
          className="mt-3 text-xs font-sans uppercase text-emerald-300"
        >
          Software Engineer &nbsp;•&nbsp; AWS &nbsp;•&nbsp; .NET &nbsp;•&nbsp; AI
        </motion.p>

        {/* Progress */}
        <div className="mt-10 w-72 h-[3px] rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-emerald-300 to-white shadow-[0_0_14px_rgba(16,185,129,0.9)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-4 flex items-center gap-3 text-[11px] font-mono text-slate-400 tabular-nums">
          <span className="text-emerald-400">&gt;</span>
          <span>{status(progress)}</span>
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ repeat: Infinity, duration: 0.9 }}
            className="inline-block w-1.5 h-3 bg-emerald-400"
          />
          <span className="text-slate-500">{String(progress).padStart(3, '0')}%</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
