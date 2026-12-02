import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bot, Sparkles, X, Send, MessageCircle, Zap } from 'lucide-react';

interface Message {
  text: string;
  isUser: boolean;
}

const suggestions = ['Skills', 'Projects', 'Experience', 'Contact'];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      text: "Hey, I'm Nyx — Rithul's AI assistant ⚡ Curious about his skills and work? Just ask!",
      isUser: false,
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const responses = useMemo(
    () => [
      {
        keywords: ['about', 'who', 'rithul', 'profile'],
        answer:
          'Rithul J Roopesh is a Software Engineer at HCLTech specializing in Full-Stack .NET development, AWS cloud solutions, enterprise applications, CMS platforms, and AI-enabled solutions. He is AWS Certified Cloud Practitioner and a Claude Certified Developer.',
      },
      {
        keywords: ['skill', 'technology', 'stack', 'tools'],
        answer:
          'His core stack includes C#, .NET Core, ASP.NET MVC, ASP.NET Web API, ADO.NET, SQL Server, AWS, Sitecore CMS, Sanity CMS, Git & GitHub, React, JavaScript, HTML, and CSS.',
      },
      {
        keywords: ['project', 'work', 'portfolio', 'github'],
        answer:
          'His featured projects include an AI chatbot, a Full-Stack .NET web application (ASP.NET Web API, MVC, and SQL Server), and a .NET WinForms notes application with a sales tracking model. He has built and deployed 20+ projects and automated workflows.',
      },
      {
        keywords: ['experience', 'job', 'hcl', 'company'],
        answer:
          'Rithul works as a Software Engineer at HCLTech, building enterprise software with .NET and SQL Server, working with AWS cloud services, and delivering CMS workflows.',
      },
      {
        keywords: ['education', 'degree', 'iit', 'ai', 'data science'],
        answer:
          'His education focus includes AI & Data Science, backend engineering, cloud architecture, system design, API security, and practical software development.',
      },
      {
        keywords: ['contact', 'email', 'linkedin', 'reach', 'hire'],
        answer:
          'You can reach Rithul through the Contact section, LinkedIn, GitHub, or email: rithul9961@gmail.com.',
      },
      {
        keywords: ['hello', 'hi', 'hey'],
        answer:
          'Hello! Ask me anything about Rithul’s portfolio. I can guide you through his skills, projects, experience, education, or contact details.',
      },
    ],
    []
  );

  const getResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase();

    const match = responses.find((item) =>
      item.keywords.some((keyword) => lowerQuery.includes(keyword))
    );

    return (
      match?.answer ??
      "I can help with Rithul's skills, projects, experience, education, GitHub, LinkedIn, or contact details. Try asking: 'What are his skills?'"
    );
  };

  const sendMessage = (value = input) => {
    const cleanValue = value.trim();

    if (!cleanValue) return;

    setMessages((prev) => [
      ...prev,
      {
        text: cleanValue,
        isUser: true,
      },
    ]);

    setInput('');
    setIsTyping(true);

    window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          text: getResponse(cleanValue),
          isUser: false,
        },
      ]);

      setIsTyping(false);
    }, 550);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') sendMessage();
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        aria-label="Open portfolio assistant"
        whileHover={{ scale: 1.12, rotate: 5 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => setIsOpen(true)}
        className="group fixed bottom-6 right-6 z-50 h-16 w-16 rounded-full bg-gradient-to-br from-emerald-400 via-green-400 to-teal-500 text-slate-950 shadow-2xl shadow-emerald-500/30 transition-all duration-300 hover:shadow-emerald-500/60"
      >
        <span className="absolute -inset-2 rounded-full bg-emerald-400/20 blur-xl transition group-hover:bg-emerald-300/30" />

        <span className="relative flex h-full w-full items-center justify-center rounded-full border border-white/40">
          <Bot size={27} />

          <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-white text-[11px] font-extrabold text-emerald-600 shadow-lg">
            AI
          </span>
        </span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.82, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.82, y: 24 }}
            transition={{ type: 'spring', stiffness: 220, damping: 22 }}
            className="fixed bottom-24 right-4 z-50 flex h-[520px] w-[calc(100vw-2rem)] max-w-[390px] flex-col overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/90 shadow-2xl shadow-emerald-950/50 backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="relative border-b border-white/10 bg-white/[0.03] p-4">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 via-green-500/10 to-teal-500/20" />

              <div className="relative flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-300 ring-1 ring-emerald-400/20">
                    <MessageCircle size={20} />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white">
                      RJR Assistant
                    </h3>

                    <p className="flex items-center gap-1 text-xs font-sans uppercase tracking-[0.1em] text-green-300">
                      <Zap size={11} /> Online
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsOpen(false)}
                  className="rounded-full p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((message, index) => (
                <motion.div
                  key={`${message.text}-${index}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${
                    message.isUser ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      message.isUser
                        ? 'bg-gradient-to-br from-emerald-400 via-green-400 to-teal-500 text-slate-950'
                        : 'border border-white/10 bg-white/[0.04] text-slate-200'
                    }`}
                  >
                    {message.text}
                  </div>
                </motion.div>
              ))}

              {/* Typing Animation */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs text-slate-300">
                    <Sparkles
                      size={14}
                      className="text-emerald-300"
                    />

                    <span className="flex gap-1">
                      <span className="h-2 w-2 animate-bounce rounded-full bg-emerald-300" />

                      <span className="h-2 w-2 animate-bounce rounded-full bg-emerald-300 [animation-delay:0.15s]" />

                      <span className="h-2 w-2 animate-bounce rounded-full bg-emerald-300 [animation-delay:0.3s]" />
                    </span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Bottom Input */}
            <div className="border-t border-white/10 p-4">
              <div className="mb-3 flex flex-wrap gap-2">
                {suggestions.map((item) => (
                  <button
                    key={item}
                    onClick={() => sendMessage(item)}
                    className="rounded-full border border-white/10 px-3 py-1.5 text-xs font-sans uppercase tracking-widest text-slate-400 transition hover:border-emerald-400/40 hover:bg-emerald-400/10 hover:text-emerald-300"
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about Rithul..."
                  className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-400/50"
                />

                <button
                  onClick={() => sendMessage()}
                  className="rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 px-4 text-slate-950 transition hover:scale-105 hover:from-emerald-300 hover:to-green-400"
                >
                  <Send size={17} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}