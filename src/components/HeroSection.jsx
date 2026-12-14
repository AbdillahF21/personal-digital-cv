import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Radio,
  MapPin,
  GraduationCap,
  Activity,
  Terminal,
} from 'lucide-react';
import { profile } from '../data/cvData';
import { useNetworkPing } from '../hooks/useNetworkPing';
import EngineerPass3D from './EngineerPass3D';
import Reveal from './Reveal';

const icons = [MapPin, Radio, GraduationCap, Activity];

export default function HeroSection() {
  const reduced = useReducedMotion();
  const [typed, setTyped] = useState(profile.roles[0]);
  const liveLink = useNetworkPing(15000);

  useEffect(() => {
    if (reduced) return;
    let n = 0,
      l = profile.roles[0].length,
      back = true,
      t;
    function tick() {
      const word = profile.roles[n];
      l += back ? -1 : 1;
      setTyped(word.slice(0, l));
      let delay = back ? 25 : 62;
      if (l === word.length) {
        back = true;
        delay = 2400;
      } else if (l === 0) {
        back = false;
        n = (n + 1) % profile.roles.length;
        delay = 300;
      }
      t = setTimeout(tick, delay);
    }
    t = setTimeout(tick, 2500);
    return () => clearTimeout(t);
  }, [reduced]);

  const telemetryItems = profile.telemetry.map(([label, value], i) => {
    if (i === 1) {
      return {
        label: liveLink.label,
        value: liveLink.value,
        status: liveLink.status,
      };
    }
    return {
      label,
      value,
      status: i === 3 ? 'optimal' : 'default',
    };
  });

  const getValueColor = (status) => {
    if (status === 'optimal') return 'text-emerald-300';
    if (status === 'good') return 'text-cyan-200';
    if (status === 'fair') return 'text-amber-300';
    if (status === 'offline') return 'text-rose-400';
    return 'text-slate-100';
  };

  return (
    <section id="home" className="wrap relative pb-14 pt-14 sm:pt-22">
      <div className="hero-grid">
        <Reveal direction="left">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-900 bg-cyan-950/60 px-3 py-1.5 font-mono text-sm text-cyan-200">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />{' '}
              NOC SYSTEM ONLINE
            </div>
            <p className="mb-2 font-mono text-sm tracking-widest text-slate-300">
              PERSONAL DIGITAL CV / 001
            </p>
            <h1 className="text-[clamp(3.3rem,7.6vw,7rem)] leading-[.94] font-extrabold tracking-[-.075em]">
              Abdillah
              <br />
              <span className="name-gradient">Fattah.</span>
            </h1>
            <div className="mt-6 flex min-h-14 items-start gap-2 font-mono text-sm text-cyan-200 sm:min-h-8 sm:text-base">
              <Terminal size={18} className="mt-0.5 shrink-0" />
              <span aria-hidden="true">
                {typed}
                <span className="ml-1 text-emerald-300">▌</span>
              </span>
              <span className="sr-only">{profile.roles.join(' | ')}</span>
            </div>
            <p className="mt-1 max-w-md text-base leading-relaxed text-slate-300">
              Mahasiswa Teknik Telekomunikasi yang membangun solusi jaringan,
              AIoT & IoT, dan antarmuka web.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#portfolio" className="primary">
                Lihat Portfolio <ArrowUpRight size={18} />
              </a>
              <a href="#contact" className="secondary">
                Hubungi Saya <ArrowDown size={17} />
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal direction="right" delay={0.1}>
          <EngineerPass3D />
        </Reveal>
      </div>

      <Reveal delay={0.12}>
        <div className="glass mt-12 grid grid-cols-2 rounded-xl lg:grid-cols-4">
          {telemetryItems.map((item, i) => {
            const Icon = icons[i];
            return (
              <div
                className="flex min-w-0 items-start gap-3 border border-white/5 p-3 sm:p-4"
                key={item.label}
              >
                <Icon size={19} className="shrink-0 text-cyan-300" />
                <div className="min-w-0 font-mono text-sm">
                  <div className="text-slate-400">{item.label}</div>
                  <div className={`truncate ${getValueColor(item.status)}`}>
                    {item.value}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}