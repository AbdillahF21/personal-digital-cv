import { Activity, FileDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import { profile } from '../data/cvData';

const links = ['Home', 'About', 'Portfolio', 'Contact'];

export default function Navbar() {
  const [active, setActive] = useState('Home');

  useEffect(() => {
    const update = () => {
      const current = [...links]
        .reverse()
        .find(
          (link) =>
            document.getElementById(link.toLowerCase())?.getBoundingClientRect()
              .top <= 150
        );
      setActive(current || 'Home');
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <header className="wrap sticky top-3 z-30 pt-2">
      <nav
        aria-label="Navigasi utama"
        className="glass flex flex-wrap items-center justify-between gap-x-3 rounded-2xl px-3 py-1 sm:px-5"
      >
        <a
          className="flex min-h-11 items-center gap-2 font-mono font-bold"
          href="#home"
        >
          <span className="rounded-lg bg-cyan-400/10 p-2 text-cyan-300">
            <Activity size={19} />
          </span>
          AF<span className="-ml-2 text-cyan-300">.NOC</span>
        </a>

        <div className="order-last flex w-full justify-between sm:order-none sm:w-auto sm:gap-3">
          {links.map((link) => (
            <a
              key={link}
              aria-current={active === link ? 'location' : undefined}
              className={`inline-flex min-h-11 items-center rounded-lg px-2 text-sm sm:px-3 ${
                active === link
                  ? 'text-cyan-300'
                  : 'text-slate-300 hover:text-white'
              }`}
              href={'#' + link.toLowerCase()}
            >
              {link}
            </a>
          ))}
        </div>

        <a
          href={profile.cvUrl || '/files/CV-Abdillah-Fattah.pdf'}
          download="CV-Abdillah-Fattah.pdf"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#1c7585] bg-gradient-to-r from-[#0d2934]/90 to-[#102126]/85 px-3 py-1 font-mono text-xs font-medium tracking-wide text-[#86efff] shadow-[inset_0_0_12px_rgba(4,184,213,0.08)] transition hover:border-cyan-400 hover:text-white sm:px-3.5 sm:py-1.5"
        >
          <FileDown size={13} className="shrink-0 text-cyan-300" />
          <span>Unduh CV</span>
        </a>
      </nav>
    </header>
  );
}