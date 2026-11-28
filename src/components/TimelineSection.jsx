import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, FileBadge } from 'lucide-react';
import {
  CATEGORY_STYLES,
  TIMELINE_CATEGORIES,
  TIMELINE_ITEMS,
} from '../data/portfolioData';

export default function TimelineSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [openKey, setOpenKey] = useState(`${TIMELINE_ITEMS[0].period}-${TIMELINE_ITEMS[0].title}`);

  const filteredItems =
    activeCategory === 'All'
      ? TIMELINE_ITEMS
      : TIMELINE_ITEMS.filter((item) => item.category === activeCategory);

  const toggleItem = (key) => {
    setOpenKey((prev) => (prev === key ? null : key));
  };

  return (
    <section id="timeline" className="border-t border-[#1F1F1F] py-12 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4 }}
        className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end"
      >
        <div>
          <span className="inline-block rounded-full border border-[#7C3AED] bg-[#7C3AED]/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#C4FF0E]">
            Milestones
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Accomplishments &amp; Journey
          </h2>
          <p className="mt-1 font-mono text-xs text-white/60">
            Filter by track or click any milestone to expand.
          </p>
        </div>

        {/* Neo-Brutalist Category Filter Pills */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Timeline categories">
          {TIMELINE_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setOpenKey(null);
                }}
                className={`rounded-full border px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider transition-all ${
                  isActive
                    ? cat.activeClass
                    : 'border-[#2A2A2A] bg-[#0D0D0D] text-white/75 hover:border-white/50 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </motion.div>

      <div className="relative ml-2.5 border-l-2 border-[#262626] pl-5 sm:ml-3 sm:pl-8">
        <div className="space-y-3">
          {filteredItems.map((item, idx) => {
            const itemKey = `${item.period}-${item.title}`;
            const isOpen = openKey === itemKey;
            const style = CATEGORY_STYLES[item.category] || CATEGORY_STYLES['Tech & AI'];

            return (
              <motion.div
                key={itemKey}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: Math.min(idx * 0.03, 0.2) }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-5 -left-[27px] h-3 w-3 rounded-full border-2 transition-colors sm:-left-[39px] ${
                    isOpen ? style.dotClass : 'border-[#404040] bg-[#000000]'
                  }`}
                />

                <div
                  className={`overflow-hidden rounded-2xl border transition-colors duration-200 ${
                    isOpen
                      ? `${style.expandedBg} ${style.expandedText}`
                      : 'border-[#262626] bg-[#0D0D0D] text-white hover:border-white/40'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(itemKey)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-4 p-4 text-left sm:p-5"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                            isOpen
                              ? style.badgeClass
                              : 'border border-[#2A2A2A] bg-black text-[#C4FF0E]'
                          }`}
                        >
                          {item.period}
                        </span>
                        <span
                          className={`font-mono text-[10px] font-bold uppercase tracking-wider ${
                            isOpen ? style.expandedMuted : 'text-white/50'
                          }`}
                        >
                          {item.category}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-base font-extrabold leading-snug sm:text-lg">
                        {item.title}
                      </h3>
                      <p
                        className={`mt-1 text-xs leading-relaxed sm:text-sm ${
                          isOpen ? style.expandedMuted : 'text-white/70'
                        }`}
                      >
                        {item.summary}
                      </p>
                    </div>

                    <ChevronDown
                      className={`mt-1 h-5 w-5 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : 'text-white/60'
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-current/15 px-4 py-4 sm:px-5">
                          <p className={`text-xs leading-relaxed sm:text-sm ${style.expandedMuted}`}>
                            {item.details}
                          </p>
                          {item.certificate && (
                            <div className="mt-3">
                              <button
                                type="button"
                                title="View Certificate (placeholder)"
                                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] font-bold transition-transform hover:scale-105 ${style.badgeClass}`}
                              >
                                <FileBadge className="h-3.5 w-3.5" />
                                <span>View Certificate ({item.certificate})</span>
                              </button>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
