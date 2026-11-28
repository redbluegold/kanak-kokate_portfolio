import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Github, Globe, Instagram, Linkedin, Mail, Send } from 'lucide-react';
import { SparkleIcon } from './GraphicAccents';
import { SOCIAL_LINKS } from '../data/portfolioData';

const SOCIAL_ICON_MAP = {
  github: Github,
  linkedin: Linkedin,
  substack: BookOpen,
  instagram: Instagram,
  duolingo: Globe,
  email: Mail,
};

export default function ContactFooter() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      name.trim() ? `Portfolio Inquiry from ${name.trim()}` : 'Portfolio Inquiry'
    );
    const body = encodeURIComponent(message.trim());
    window.location.href = `mailto:kanak.kokate@example.com?subject=${subject}&body=${body}`;
  };

  return (
    <footer id="contact" className="border-t border-[#1F1F1F] py-12 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4 }}
      >
        <div className="rounded-2xl border border-[#2A2A2A] bg-[#0D0D0D] p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#C4FF0E] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-black">
                <SparkleIcon className="h-3 w-3" />
                <span>Contact</span>
              </div>

              <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Let&apos;s build or talk.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Open to collaborating on student tools, AI workflows, theatre scripts, and
                interesting conversations.
              </p>

              <div className="mt-6 grid grid-cols-3 gap-2 sm:max-w-[220px]">
                {SOCIAL_LINKS.map((item) => {
                  const Icon = SOCIAL_ICON_MAP[item.key] || Globe;
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      target={item.key === 'email' ? undefined : '_blank'}
                      rel={item.key === 'email' ? undefined : 'noreferrer'}
                      aria-label={item.name}
                      title={item.name}
                      className="inline-flex h-10 items-center justify-center rounded-xl border border-[#2A2A2A] bg-black text-white/80 transition-colors hover:border-[#C4FF0E] hover:text-[#C4FF0E]"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 md:col-span-7">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-white/70"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-[#2A2A2A] bg-black px-3.5 py-2.5 text-sm text-white placeholder-white/35 outline-none transition-colors focus:border-[#C4FF0E]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-white/70"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="What would you like to talk about?"
                  className="w-full resize-none rounded-xl border border-[#2A2A2A] bg-black px-3.5 py-2.5 text-sm text-white placeholder-white/35 outline-none transition-colors focus:border-[#C4FF0E]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#C4FF0E] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-black transition-transform hover:scale-105"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Send Email</span>
              </button>
            </form>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 font-mono text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Kanak Kokate</p>
          <p>Varale, Talegaon, Pune · DYPCOEI</p>
        </div>
      </motion.div>
    </footer>
  );
}
