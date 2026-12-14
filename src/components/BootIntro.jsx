import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  RadioTower,
  ShieldCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

const bootLogs = [
  { threshold: 10, code: 'SYS', text: 'Initializing AF.NOC Core Environment...' },
  { threshold: 35, code: 'RF ', text: 'Syncing 4G LTE, Antenna & Fiber Optic Modules...' },
  { threshold: 62, code: 'NET', text: 'Verifying Routing Topology & AIoT Telemetry...' },
  { threshold: 88, code: 'OK ', text: 'Node SEMARANG-ID Connected (-45 dBm • Optimal)' },
];

export default function BootIntro({ onComplete = () => {} }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const [audioState, setAudioState] = useState(() => soundEngine.getState());
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const unsubscribe = soundEngine.subscribe(setAudioState);

    // Langsung putar luar.mp3 saat halaman pembuka dimuat
    soundEngine.setMode('intro');

    // Jika browser menahan autoplay sebelum interaksi pertama, nyalakan begitu
    // pengguna menyentuh/mengklik layar atau menekan tombol keyboard apa pun
    const unlockOnGesture = async () => {
      const ok = await soundEngine.unlock();
      if (ok) {
        cleanupListeners();
      }
    };

    const cleanupListeners = () => {
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('click', unlockOnGesture);
      window.removeEventListener('touchstart', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
    };

    window.addEventListener('pointerdown', unlockOnGesture);
    window.addEventListener('click', unlockOnGesture);
    window.addEventListener('touchstart', unlockOnGesture);
    window.addEventListener('keydown', unlockOnGesture);

    return () => {
      unsubscribe();
      cleanupListeners();
    };
  }, []);

  const handleEnter = () => {
    soundEngine.setMode('ambient');
    soundEngine.playEnterClick();
    setVisible(false);
    if (onComplete) onComplete();
  };

  useEffect(() => {
    if (reduceMotion) {
      setProgress(100);
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const step = prev < 70 ? 4 : 3;
        return Math.min(100, prev + step);
      });
    }, 75);

    return () => clearInterval(interval);
  }, [reduceMotion]);

  const isReady = progress >= 100;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="noc-boot-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.55, ease: 'easeInOut' }}
          className="grid-on fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#090d16] px-4 text-slate-100"
          role="dialog"
          aria-modal="true"
          aria-label="Memuat Personal Digital CV Abdillah Fattah"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-cyan-500/15 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-emerald-500/15 blur-[110px]"
          />

          {/* Bilah kontrol atas: Ikon Speaker saja & Skip Intro */}
          <div className="fixed top-5 right-5 z-10 flex items-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                soundEngine.toggleMute();
              }}
              aria-label={audioState.isMuted ? 'Nyalakan suara' : 'Matikan suara'}
              title={audioState.isMuted ? 'Nyalakan Suara' : 'Bisukan Suara'}
              className={`flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition ${
                audioState.isMuted
                  ? 'border-slate-700/80 bg-slate-900/75 text-slate-400 hover:border-cyan-400 hover:text-cyan-200'
                  : 'border-cyan-500/60 bg-cyan-950/60 text-cyan-200 hover:border-cyan-400'
              }`}
            >
              {audioState.isMuted ? (
                <VolumeX size={16} />
              ) : (
                <Volume2 size={16} />
              )}
            </button>

            <button
              type="button"
              onClick={handleEnter}
              className="rounded-full border border-slate-700/80 bg-slate-900/75 px-3.5 py-1.5 font-mono text-xs text-slate-300 backdrop-blur-md transition hover:border-cyan-400 hover:text-cyan-200"
            >
              Skip Intro &rarr;
            </button>
          </div>

          {/* Kartu Utama Terminal Boot */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="glass relative w-full max-w-lg overflow-hidden rounded-2xl border border-cyan-500/35 p-6 shadow-[0_0_50px_rgba(6,182,212,0.14)] sm:p-8"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400" />

            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 font-mono text-sm font-bold">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                  <Activity size={18} />
                </span>
                <div>
                  <div className="tracking-wide text-white">
                    AF<span className="text-cyan-300">.NOC</span>
                  </div>
                  <div className="text-[11px] font-normal text-slate-400">
                    PERSONAL DIGITAL CV
                  </div>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                {isReady ? 'LINK ESTABLISHED' : 'HANDSHAKING'}
              </span>
            </div>

            <div className="my-6 flex flex-col items-center text-center">
              <div className="relative mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/40 bg-slate-950/80 text-cyan-300 shadow-[0_0_25px_rgba(34,211,238,0.2)]">
                {!reduceMotion && (
                  <span className="absolute inset-0 animate-ping rounded-2xl border border-cyan-400/30" />
                )}
                <RadioTower size={28} />
              </div>

              <h1 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                Abdillah Fattah
              </h1>
              <p className="mt-1 font-mono text-xs text-cyan-200/90 sm:text-sm">
                Telecommunication &bull; Network &bull; AIoT Engineer
              </p>
            </div>

            <div className="mb-4">
              <div className="mb-1.5 flex items-center justify-between font-mono text-xs">
                <span className="text-slate-400">
                  {isReady ? 'SYSTEM READY' : 'LOADING TELEMETRY DATA...'}
                </span>
                <span className="font-bold text-cyan-300">{progress}%</span>
              </div>

              <div className="h-2.5 w-full overflow-hidden rounded-full border border-slate-700/80 bg-slate-950/90 p-0.5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 transition-all duration-150 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div
              aria-live="polite"
              className="space-y-1.5 rounded-xl border border-slate-800 bg-slate-950/75 p-3.5 font-mono text-[11px] sm:text-xs"
            >
              {bootLogs.map((item) => {
                const active = progress >= item.threshold;
                return (
                  <div
                    key={item.text}
                    className={`flex items-start gap-2 transition-opacity duration-300 ${
                      active ? 'opacity-100' : 'opacity-25'
                    }`}
                  >
                    <span
                      className={
                        item.code === 'OK '
                          ? 'font-bold text-emerald-400'
                          : 'font-bold text-cyan-300'
                      }
                    >
                      [{item.code}]
                    </span>
                    <span className="text-slate-300">{item.text}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                <ShieldCheck size={14} className="text-emerald-400" />
                <span>NODE: SEMARANG-ID</span>
              </div>

              <button
                type="button"
                onClick={handleEnter}
                className={`inline-flex min-h-10 items-center gap-2 rounded-lg px-4 text-xs font-extrabold transition sm:text-sm ${
                  isReady
                    ? 'bg-cyan-300 text-slate-950 shadow-[0_0_20px_rgba(103,232,249,0.4)] hover:bg-cyan-200'
                    : 'border border-slate-700 bg-slate-900/80 text-slate-300 hover:border-cyan-400 hover:text-white'
                }`}
              >
                <span>{isReady ? 'Masuk ke Portofolio' : 'Lewati'}</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}