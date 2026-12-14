import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ArrowLeft,
  Images,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

export default function AchievementModal({ achievement, onClose }) {
  const dialogRef = useRef(null);
  const [view, setView] = useState('detail'); // 'detail' | 'attachments'

  // State zoom untuk gambar cover di halaman Detail
  const [isCoverZoomed, setIsCoverZoomed] = useState(false);
  const [coverPanOrigin, setCoverPanOrigin] = useState('50% 50%');

  // State lightbox & zoom untuk gambar di halaman Lampiran
  const [zoomIndex, setZoomIndex] = useState(null);
  const [isDeepZoom, setIsDeepZoom] = useState(false);
  const [panOrigin, setPanOrigin] = useState('50% 50%');

  // Reset state & buka/tutup modal saat data achievement berubah
  useEffect(() => {
    setView('detail');
    setIsCoverZoomed(false);
    setCoverPanOrigin('50% 50%');
    setZoomIndex(null);
    setIsDeepZoom(false);
    setPanOrigin('50% 50%');

    const dialog = dialogRef.current;
    if (!dialog) return;

    if (achievement) {
      if (!dialog.open) dialog.showModal();
      dialog.scrollTop = 0;
    } else if (dialog.open) {
      dialog.close();
    }
  }, [achievement]);

  // Kunci scroll halaman belakang selama modal terbuka
  useEffect(() => {
    if (!achievement) return;

    const html = document.documentElement;
    const body = document.body;
    const scrollbarWidth = window.innerWidth - html.clientWidth;

    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPaddingRight = body.style.paddingRight;

    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.paddingRight = prevBodyPaddingRight;
    };
  }, [achievement]);

  // Pastikan scroll selalu mulai dari atas saat pindah Detail <-> Lampiran
  useEffect(() => {
    if (dialogRef.current) {
      dialogRef.current.scrollTop = 0;
    }
  }, [view]);

  // Reset deep zoom tiap kali berpindah gambar di lightbox
  useEffect(() => {
    setIsDeepZoom(false);
    setPanOrigin('50% 50%');
  }, [zoomIndex]);

  // Navigasi keyboard (Panah Kiri/Kanan) saat lightbox terbuka
  useEffect(() => {
    if (zoomIndex === null || !achievement?.attachments?.length) return;
    const total = achievement.attachments.length;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        setZoomIndex((prev) => (prev + 1) % total);
      } else if (e.key === 'ArrowLeft') {
        setZoomIndex((prev) => (prev - 1 + total) % total);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [zoomIndex, achievement]);

  if (!achievement) return null;

  const hasAttachments =
    Array.isArray(achievement.attachments) && achievement.attachments.length > 0;
  const activeZoomItem =
    hasAttachments && zoomIndex !== null
      ? achievement.attachments[zoomIndex]
      : null;

  const calculateOrigin = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(
      0,
      Math.min(100, ((e.clientX - rect.left) / rect.width) * 100)
    );
    const y = Math.max(
      0,
      Math.min(100, ((e.clientY - rect.top) / rect.height) * 100)
    );
    return `${x.toFixed(1)}% ${y.toFixed(1)}%`;
  };

  // Handler zoom gambar cover di halaman Detail
  const handleCoverClick = (e) => {
    if (!isCoverZoomed) {
      setCoverPanOrigin(calculateOrigin(e));
      setIsCoverZoomed(true);
    } else {
      setIsCoverZoomed(false);
      setCoverPanOrigin('50% 50%');
    }
  };

  const handleCoverMouseMove = (e) => {
    if (!isCoverZoomed) return;
    setCoverPanOrigin(calculateOrigin(e));
  };

  // Handler zoom gambar lightbox di halaman Lampiran
  const handleLightboxImageClick = (e) => {
    if (!isDeepZoom) {
      setPanOrigin(calculateOrigin(e));
      setIsDeepZoom(true);
    } else {
      setIsDeepZoom(false);
      setPanOrigin('50% 50%');
    }
  };

  const handleLightboxMouseMove = (e) => {
    if (!isDeepZoom) return;
    setPanOrigin(calculateOrigin(e));
  };

  const switchView = (nextView) => {
    if (dialogRef.current) {
      dialogRef.current.scrollTop = 0;
    }
    setIsCoverZoomed(false);
    setView(nextView);
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onCancel={(e) => {
        if (isDeepZoom) {
          e.preventDefault();
          setIsDeepZoom(false);
          return;
        }
        if (zoomIndex !== null) {
          e.preventDefault();
          setZoomIndex(null);
          return;
        }
        if (isCoverZoomed) {
          e.preventDefault();
          setIsCoverZoomed(false);
        }
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current && zoomIndex === null) onClose();
      }}
      className={
        'modal overscroll-contain overflow-y-auto p-0 shadow-[0_24px_60px_rgba(0,0,0,0.75)] transition-all duration-300 ' +
        (view === 'attachments'
          ? '!w-[min(860px,calc(100%-2rem))]'
          : '!w-[min(680px,calc(100%-2rem))]')
      }
    >
      <div className="p-5 sm:p-7">
        {/* Header Atas Modal */}
        <div className="flex items-center justify-between gap-3">
          {view === 'attachments' ? (
            <button
              type="button"
              onClick={() => {
                setZoomIndex(null);
                switchView('detail');
              }}
              className="secondary !min-h-10 !px-3.5 text-cyan-200"
            >
              <ArrowLeft size={16} /> Kembali ke Detail
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip font-mono text-xs text-emerald-300">
                {achievement.organizer}
              </span>
              <span className="font-mono text-xs text-cyan-300 sm:text-sm">
                · {achievement.year}
              </span>
            </div>
          )}

          <button
            type="button"
            aria-label="Tutup modal penghargaan"
            onClick={onClose}
            className="secondary !h-10 !w-10 !min-w-10 !p-0 text-slate-300 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        {/* Perpindahan Halaman Detail <-> Halaman Lampiran */}
        <AnimatePresence
          mode="wait"
          onExitComplete={() => {
            if (dialogRef.current) dialogRef.current.scrollTop = 0;
          }}
        >
          {view === 'detail' ? (
            <motion.div
              key="detail-view"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.2 }}
              className="mt-5"
            >
              {/* Judul + Badge Kecil */}
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-xl leading-snug font-extrabold tracking-tight text-white sm:text-2xl">
                  {achievement.title}
                </h3>

                {achievement.badge && (
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-cyan-500/40 bg-slate-950 p-1.5 shadow-[0_0_20px_rgba(6,182,212,0.15)] sm:h-16 sm:w-16">
                    <img
                      src={achievement.badge}
                      onError={(e) => {
                        e.currentTarget.src = '/images/placeholder.svg';
                      }}
                      alt={`Badge ${achievement.title}`}
                      className="h-full w-full object-contain"
                    />
                  </div>
                )}
              </div>

              {/* Area Cover Penghargaan dengan Direct Interactive Zoom In/Out */}
              {achievement.coverImage && (
                <div className="mt-5 overflow-hidden rounded-xl border border-cyan-800/70 bg-[#070c14]">
                  <div className="flex items-center justify-between border-b border-slate-800 bg-[#0b1320] px-3.5 py-2">
                    <span className="font-mono text-[11px] text-slate-400 sm:text-xs">
                      {isCoverZoomed
                        ? 'Gerakkan kursor untuk menggeser · Klik untuk perkecil'
                        : 'Klik gambar untuk memperbesar (Zoom)'}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setIsCoverZoomed((prev) => !prev);
                        setCoverPanOrigin('50% 50%');
                      }}
                      className="inline-flex items-center gap-1.5 rounded-md border border-cyan-500/40 bg-cyan-950/50 px-2.5 py-1 font-mono text-xs text-cyan-200 transition hover:border-cyan-400"
                    >
                      {isCoverZoomed ? (
                        <>
                          <ZoomOut size={14} /> Zoom Out
                        </>
                      ) : (
                        <>
                          <ZoomIn size={14} /> Zoom In
                        </>
                      )}
                    </button>
                  </div>

                  <div className="relative flex items-center justify-center overflow-hidden bg-slate-950 p-2 sm:p-3">
                    <img
                      src={achievement.coverImage}
                      onClick={handleCoverClick}
                      onMouseMove={handleCoverMouseMove}
                      onError={(e) => {
                        e.currentTarget.src = '/images/placeholder.svg';
                      }}
                      alt={`Dokumentasi ${achievement.title}`}
                      style={{
                        transformOrigin: coverPanOrigin,
                        transform: isCoverZoomed ? 'scale(2.2)' : 'scale(1)',
                      }}
                      className={
                        'max-h-80 w-auto max-w-full rounded-lg object-contain transition-transform duration-150 ease-out select-none ' +
                        (isCoverZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in')
                      }
                    />
                  </div>
                </div>
              )}

              {/* Penjelasan Penghargaan */}
              <div className="mt-5">
                <p className="text-justify text-sm leading-relaxed text-slate-300 sm:text-base">
                  {achievement.desc}
                </p>

                {Array.isArray(achievement.highlights) &&
                  achievement.highlights.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {achievement.highlights.map((item) => (
                        <span key={item} className="chip text-xs">
                          {item}
                        </span>
                      ))}
                    </div>
                  )}
              </div>

              {/* Tombol Lampiran (Sama seperti halaman Projects) */}
              {hasAttachments && (
                <div className="mt-6 flex items-center justify-between border-t border-slate-800 pt-5">
                  <span className="font-mono text-xs text-slate-400">
                    Dokumentasi visual ({achievement.attachments.length} gambar)
                  </span>
                  <button
                    type="button"
                    onClick={() => switchView('attachments')}
                    className="primary"
                  >
                    <Images size={18} /> Lampiran
                  </button>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="attachments-view"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              transition={{ duration: 0.2 }}
              className="mt-5"
            >
              <div className="border-b border-slate-800 pb-4">
                <p className="font-mono text-xs tracking-widest text-emerald-300">
                  LAMPIRAN DOKUMENTASI
                </p>
                <h3 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                  {achievement.title}
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Klik pada gambar untuk membuka tampilan layar penuh.
                </p>
              </div>

              {/* Daftar Gambar Lampiran + Keterangan di Bawah Masing-Masing Gambar */}
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {achievement.attachments.map((item, idx) => (
                  <figure
                    key={idx}
                    className="group overflow-hidden rounded-xl border border-slate-700/80 bg-[#0b1320]"
                  >
                    <div
                      onClick={() => setZoomIndex(idx)}
                      className="relative aspect-video w-full cursor-zoom-in overflow-hidden bg-slate-950"
                    >
                      <img
                        src={item.src}
                        onError={(e) => {
                          e.currentTarget.src = '/images/placeholder.svg';
                        }}
                        alt={item.caption}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md border border-cyan-500/40 bg-slate-950/85 px-2 py-1 font-mono text-[11px] text-cyan-200">
                        <Maximize2 size={12} /> Perbesar
                      </span>
                    </div>
                    <figcaption className="border-t border-slate-800 p-3.5 text-sm leading-relaxed text-slate-300">
                      <span className="mb-1 block font-mono text-xs text-emerald-300">
                        Gambar {idx + 1}
                      </span>
                      {item.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Lightbox Overlay Melayang + Interactive Cursor Zoom */}
      <AnimatePresence>
        {activeZoomItem && (
          <motion.div
            key="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setZoomIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#04070d]/92 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-cyan-500/50 bg-[#0b1320] shadow-[0_24px_80px_rgba(0,0,0,0.9)]"
            >
              {/* Bar Atas Lightbox */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 px-4 py-3 sm:px-5">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-cyan-300 sm:text-sm">
                    GAMBAR {zoomIndex + 1} DARI {achievement.attachments.length}
                  </span>
                  <span className="hidden font-mono text-xs text-slate-400 md:inline">
                    ·{' '}
                    {isDeepZoom
                      ? 'Gerakkan kursor untuk menggeser'
                      : 'Klik gambar untuk zoom 2.2x'}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsDeepZoom((prev) => !prev);
                      setPanOrigin('50% 50%');
                    }}
                    className="secondary !min-h-9 !px-3 text-xs text-cyan-200"
                  >
                    {isDeepZoom ? (
                      <>
                        <ZoomOut size={15} /> Reset Zoom
                      </>
                    ) : (
                      <>
                        <ZoomIn size={15} /> Zoom 2.2x
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setZoomIndex(null)}
                    className="secondary !min-h-9 !px-3 text-xs text-slate-200 hover:text-white"
                  >
                    Tutup <X size={15} />
                  </button>
                </div>
              </div>

              {/* Area Gambar Besar */}
              <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-slate-950 p-2 sm:p-4">
                {achievement.attachments.length > 1 && !isDeepZoom && (
                  <button
                    type="button"
                    aria-label="Gambar sebelumnya"
                    onClick={() =>
                      setZoomIndex(
                        (prev) =>
                          (prev - 1 + achievement.attachments.length) %
                          achievement.attachments.length
                      )
                    }
                    className="absolute left-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 bg-slate-900/90 text-white shadow-lg transition hover:border-cyan-400 hover:text-cyan-300 sm:left-5 sm:h-11 sm:w-11"
                  >
                    <ChevronLeft size={22} />
                  </button>
                )}

                <img
                  src={activeZoomItem.src}
                  onClick={handleLightboxImageClick}
                  onMouseMove={handleLightboxMouseMove}
                  onError={(e) => {
                    e.currentTarget.src = '/images/placeholder.svg';
                  }}
                  alt={activeZoomItem.caption}
                  style={{
                    transformOrigin: panOrigin,
                    transform: isDeepZoom ? 'scale(2.2)' : 'scale(1)',
                  }}
                  className={
                    'max-h-[66vh] w-auto max-w-full rounded-lg object-contain transition-transform duration-150 ease-out select-none ' +
                    (isDeepZoom ? 'cursor-zoom-out' : 'cursor-zoom-in')
                  }
                />

                {achievement.attachments.length > 1 && !isDeepZoom && (
                  <button
                    type="button"
                    aria-label="Gambar berikutnya"
                    onClick={() =>
                      setZoomIndex(
                        (prev) => (prev + 1) % achievement.attachments.length
                      )
                    }
                    className="absolute right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 bg-slate-900/90 text-white shadow-lg transition hover:border-cyan-400 hover:text-cyan-300 sm:right-5 sm:h-11 sm:w-11"
                  >
                    <ChevronRight size={22} />
                  </button>
                )}
              </div>

              {/* Keterangan Gambar Rata Tengah (Khusus di Mode Perbesar) */}
              <div className="border-t border-slate-800 bg-[#0e1828] px-4 py-3.5 text-center sm:px-6">
                <p className="mx-auto max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base">
                  {activeZoomItem.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </dialog>
  );
}