import { NAV_LINKS } from '../data/portfolioData';
import { SparkleIcon } from './GraphicAccents';

export default function Navbar({ onNavigate }) {
  const handleClick = (e, href) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#1F1F1F] bg-[#000000]/90 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3 sm:px-6"
      >
        <a
          href="#overview"
          onClick={(e) => handleClick(e, '#overview')}
          className="inline-flex shrink-0 items-center gap-1.5 font-display text-xs font-extrabold tracking-tight text-white transition-colors hover:text-[#C4FF0E] sm:gap-2 sm:text-base"
        >
          <SparkleIcon className="h-3.5 w-3.5 text-[#C4FF0E] sm:h-4 sm:w-4" />
          <span>KANAK.</span>
        </a>

        <ul className="flex items-center gap-1 sm:gap-2.5">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className="rounded-full border border-transparent px-1.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wide text-white/75 transition-all hover:border-[#C4FF0E] hover:bg-[#C4FF0E] hover:text-black sm:px-3 sm:text-xs sm:tracking-wider"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
