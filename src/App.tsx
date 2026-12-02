import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import IPFProjects from './components/IPFProjects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import Preloader from './components/Preloader';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const total = 3400;

    const tick = setInterval(() => {
      const pct = Math.min(100, Math.round(((Date.now() - start) / total) * 100));
      setProgress(pct);
    }, 40);

    const timer = setTimeout(() => setLoading(false), total + 200);

    return () => {
      clearInterval(tick);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#020617] overflow-hidden selection:bg-emerald-500/30 selection:text-white">

      {/* Background Glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">

        <motion.div
          animate={{
            x: [0, 40, 0],
            y: [0, -30, 0]
          }}
          transition={{
            repeat: Infinity,
            duration: 10,
            ease: 'easeInOut'
          }}
          className="absolute top-[10%] left-[10%] w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[120px]"
        />

        <motion.div
          animate={{
            x: [0, -40, 0],
            y: [0, 30, 0]
          }}
          transition={{
            repeat: Infinity,
            duration: 12,
            ease: 'easeInOut'
          }}
          className="absolute bottom-[10%] right-[10%] w-[420px] h-[420px] bg-emerald-400/10 rounded-full blur-[120px]"
        />
      </div>

      <AnimatePresence mode="wait">

        {loading ? (
          <Preloader key="preloader" progress={progress} />
        ) : (
          <motion.div
            key="content"
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            transition={{
              duration: 1
            }}
          >

            {/* Noise Overlay */}
            <div className="noise-bg pointer-events-none fixed inset-0 z-50 overflow-hidden" />

            {/* Navbar */}
            <Navbar />

            {/* Main */}
            <main className="relative z-10">

              {/* Hero */}
              <Hero />

              {/* Sections */}
              <div className="max-w-6xl mx-auto space-y-0 pb-8 px-6">

                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <About />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <Skills />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <Projects />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <IPFProjects />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <Experience />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <Education />
                </motion.div>

                <Contact />
              </div>
            </main>

            {/* Chatbot */}
            <Chatbot />

            {/* Footer */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}