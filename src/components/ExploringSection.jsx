import { motion } from 'framer-motion';
import { BentoTile, BoldArrow, SparkleIcon } from './GraphicAccents';
import { EXPLORING_CARDS } from '../data/portfolioData';

export default function ExploringSection() {
  return (
    <section id="focus" className="border-t border-[#1F1F1F] py-12 sm:py-14">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4 }}
        className="mb-6 flex flex-wrap items-end justify-between gap-3"
      >
        <div>
          <span className="inline-block rounded-full border border-[#C4FF0E] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#C4FF0E]">
            Active Focus
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Currently Exploring
          </h2>
        </div>
        <SparkleIcon className="h-6 w-6 text-[#C4FF0E]" />
      </motion.div>

      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
        {EXPLORING_CARDS.map((card, index) => (
          <BentoTile
            key={card.title}
            tilt={index % 2 === 0 ? -0.6 : 0.6}
            delay={index * 0.05}
            className={`${card.accentBg} ${card.accentText} p-5 sm:p-6`}
          >
            <div className="flex h-full flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${card.pillClass}`}
                  >
                    {card.tag}
                  </span>
                  <BoldArrow className="h-4 w-4 shrink-0" />
                </div>
                <h3 className="mt-3 font-display text-xl font-extrabold leading-tight">
                  {card.title}
                </h3>
              </div>
              <p className="text-xs leading-relaxed opacity-85 sm:text-sm">{card.description}</p>
            </div>
          </BentoTile>
        ))}
      </div>
    </section>
  );
}
