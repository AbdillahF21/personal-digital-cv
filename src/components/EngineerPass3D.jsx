import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Activity, ScanLine, Fingerprint, RotateCw } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { profile } from '../data/cvData';

export default function EngineerPass3D() {
  const [flip, setFlip] = useState(false);
  const [tilt, setTilt] = useState([0, 0]);
  const reduce = useReducedMotion();

  return (
    <div className="pass-stage">
      <motion.button
        type="button"
        aria-label="Balik kartu Engineer Pass"
        aria-pressed={flip}
        className="pass group"
        onClick={() => setFlip(!flip)}
        onPointerLeave={() => setTilt([0, 0])}
        onPointerMove={(e) => {
          if (reduce || e.pointerType !== 'mouse') return;
          const r = e.currentTarget.getBoundingClientRect();
          setTilt([
            (0.5 - (e.clientY - r.top) / r.height) * 12,
            ((e.clientX - r.left) / r.width - 0.5) * 12,
          ]);
        }}
        animate={{ rotateX: tilt[0], rotateY: tilt[1] }}
        transition={{ type: 'spring', stiffness: 180, damping: 24 }}
      >
        <motion.div
          key={String(flip)}
          initial={reduce ? false : { rotateY: -75, opacity: 0 }}
          animate={{ rotateY: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="relative flex h-full flex-col justify-between"
        >
          {/* Header Kartu */}
          <div className="flex items-center justify-between border-b border-cyan-900 pb-3 font-mono text-sm text-cyan-200">
            <span className="flex items-center gap-2">
              <ScanLine size={18} /> ENGINEER PASS
            </span>
            <span className="text-emerald-300">● ACTIVE</span>
          </div>

          {/* Isi Tengah Kartu (Depan vs Belakang) */}
          {flip ? (
            <div className="flex flex-1 items-center justify-center gap-5 py-3 sm:gap-8">
              {[
                ['GitHub', profile.github],
                ['LinkedIn', profile.linkedin],
              ].map(([label, url]) => (
                <div key={label} className="text-center text-sm">
                  <div className="mb-2 rounded-lg bg-white p-2.5">
                    <QRCodeSVG value={url} size={90} title={label} />
                  </div>
                  {label}
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-1 items-center gap-5 py-3 sm:gap-7">
              {/* Bingkai Foto */}
              <img
                className="h-[124px] w-[100px] shrink-0 rounded-xl border-2 border-cyan-500/50 bg-slate-950 object-cover object-top shadow-[0_0_20px_rgba(6,182,212,0.18)] sm:h-[148px] sm:w-[118px]"
                src={profile.photo}
                onError={(e) => {
                  if (!e.currentTarget.src.endsWith(profile.fallback)) {
                    e.currentTarget.src = profile.fallback;
                  }
                }}
                alt="Foto Abdillah Fattah"
              />

              {/* Blok Teks Identitas di Kanan */}
              <div className="min-w-0 flex-1 pl-1 text-left">
                <div className="font-mono text-xs tracking-wider text-cyan-300 sm:text-sm">
                  ID / AF-001
                </div>
                <div className="mt-1.5 text-xl leading-tight font-bold text-white sm:text-2xl">
                  {profile.name}
                </div>
                <div className="mt-1.5 text-sm leading-snug text-slate-300">
                  Telecommunication Engineering
                </div>
                <div className="mt-2.5 font-mono text-xs text-emerald-300 sm:text-sm">
                  ● SEMARANG-ID
                </div>
              </div>
            </div>
          )}

          {/* Footer Kartu */}
          <div className="flex items-center justify-between border-t border-cyan-900 pt-3 font-mono text-sm text-slate-300">
            <span className="flex items-center gap-2">
              <Fingerprint size={18} className="text-cyan-300" /> NOC / IDENTITY
            </span>
            <Activity size={22} className="text-emerald-300" />
          </div>
        </motion.div>
      </motion.button>

      <span className="mt-4 flex items-center justify-center gap-2 font-mono text-sm text-slate-400">
        <RotateCw size={14} /> Klik untuk membalik kartu
      </span>
    </div>
  );
}