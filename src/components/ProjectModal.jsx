import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ArrowDown,
  ArrowLeft,
  Images,
  ClipboardList,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const [view, setView] = useState('detail'); // 'detail' | 'attachments'
  const [zoomIndex, setZoomIndex] = useState(null);
  const [isDeepZoom, setIsDeepZoom] = useState(false);
  const [panOrigin, setPanOrigin] = useState('50% 50%');

  // Buka/tutup modal & reset state saat proyek berubah
  useEffect(() => {
    setView('detail');
    setZoomIndex(null);
    setIsDeepZoom(false);
    setPanOrigin('50% 50%');
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) dialog.showModal();
      dialog.scrollTop = 0;
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  // Kunci scroll halaman belakang selama modal detail/lampiran terbuka
  useEffect(() => {
    if (!project) return;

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
  }, [project]);

  // Pastikan posisi scroll selalu mulai dari paling atas saat pindah Detail <-> Lampiran
  useEffect(() => {
    if (dialogRef.current) {
      dialogRef.current.scrollTop = 0;
    }
  }, [view]);

  // Reset zoom tiap kali pindah gambar atau menutup lightbox
  useEffect(() => {
    setIsDeepZoom(false);
    setPanOrigin('50% 50%');
  }, [zoomIndex]);

  // Navigasi keyboard (Panah Kiri/Kanan) saat mode perbesar aktif
  useEffect(() => {
    if (zoomIndex === null || !project?.attachments?.length) return;
    const total = project.attachments.length;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        setZoomIndex((prev) => (prev + 1) % total);
      } else if (e.key === 'ArrowLeft') {
        setZoomIndex((prev) => (prev - 1 + total) % total);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [zoomIndex, project]);

  if (!project) return null;

  const hasAttachments =
    Array.isArray(project.attachments) && project.attachments.length > 0;
  const activeZoomItem =
    hasAttachments && zoomIndex !== null ? project.attachments[zoomIndex] : null;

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

  const handleImageClick = (e) => {
    if (!isDeepZoom) {
      setPanOrigin(calculateOrigin(e));
      setIsDeepZoom(true);
    } else {
      setIsDeepZoom(false);
      setPanOrigin('50% 50%');
    }
  };

  const handleImageMouseMove = (e) => {
    if (!isDeepZoom) return;
    setPanOrigin(calculateOrigin(e));
  };

  const switchView = (nextView) => {
    if (dialogRef.current) {
      dialogRef.current.scrollTop = 0;
    }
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
        }
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current && zoomIndex === null) onClose();
      }}
      className={
        'modal overscroll-contain overflow-y-auto p-0 shadow-[0_24px_60px_rgba(0,0,0,0.75)] transition-all duration-300 ' +
        (view === 'attachments'
          ? '!w-[min(860px,calc(100%-2rem))]'
          : '!w-[min(640px,calc(100%-2rem))]')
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
              <span className="chip">{project.category}</span>
              {project.meta && (
                <span className="font-mono text-xs text-emerald-300 sm:text-sm">
                  {project.meta}
                </span>
              )}
            </div>
          )}

          <button
            type="button"
            aria-label="Tutup modal"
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
              <h3 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {project.title}
              </h3>

              {/* Gambar Utama Rata Tengah (Sebelum Paragraf Penjelasan) */}
              {project.heroImage && (
                <div className="my-5 flex justify-center">
                  <img
                    src={project.heroImage}
                    onError={(e) => {
                      e.currentTarget.src = '/images/placeholder.svg';
                    }}
                    alt={`Preview ${project.title}`}
                    className="max-h-64 w-auto max-w-full rounded-xl border border-cyan-800/70 bg-slate-950 object-contain shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                  />
                </div>
              )}

              {/* Penjelasan Lengkap Proyek */}
              <p className="mt-3 text-justify text-sm leading-relaxed text-slate-300 sm:text-base">
                {project.detailDesc || project.desc}
              </p>

              {/* Sub-bab Tugas (atau fallback Alur Arsitektur untuk proyek lain) */}
              {project.tugas ? (
                <div className="mt-6 rounded-xl border border-cyan-800/70 bg-[#0b1320] p-4 sm:p-5">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-cyan-300 uppercase sm:text-sm">
                    <ClipboardList size={17} />
                    <span>Tugas</span>
                  </div>
                  <p className="mt-2.5 text-justify text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                    {project.tugas}
                  </p>
                </div>
              ) : (
                Array.isArray(project.flow) && (
                  <div className="mt-6">
                    <p className="mb-3 font-mono text-xs tracking-wider text-cyan-300">
                      // ALUR ARSITEKTUR
                    </p>
                    <div className="space-y-2">
                      {project.flow.map((step, i) => (
                        <div key={step}>
                          <div className="rounded-xl border border-cyan-900 bg-[#0b1320] px-4 py-3 text-center text-sm font-medium text-slate-100">
                            {step}
                          </div>
                          {i < project.flow.length - 1 && (
                            <ArrowDown
                              size={16}
                              className="mx-auto my-1.5 text-cyan-400"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )
              )}

              {/* Tombol Lampiran */}
              {hasAttachments && (
                <div className="mt-6 flex items-center justify-between border-t border-slate-800 pt-5">
                  <span className="font-mono text-xs text-slate-400">
                    Dokumentasi visual ({project.attachments.length} gambar)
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
                  {project.title}
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Klik pada gambar untuk membuka tampilan layar penuh.
                </p>
              </div>

              {/* Daftar Gambar Lampiran + Keterangan di Bawah Masing-Masing Gambar */}
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {project.attachments.map((item, idx) => (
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
                    GAMBAR {zoomIndex + 1} DARI {project.attachments.length}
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
                {project.attachments.length > 1 && !isDeepZoom && (
                  <button
                    type="button"
                    aria-label="Gambar sebelumnya"
                    onClick={() =>
                      setZoomIndex(
                        (prev) =>
                          (prev - 1 + project.attachments.length) %
                          project.attachments.length
                      )
                    }
                    className="absolute left-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 bg-slate-900/90 text-white shadow-lg transition hover:border-cyan-400 hover:text-cyan-300 sm:left-5 sm:h-11 sm:w-11"
                  >
                    <ChevronLeft size={22} />
                  </button>
                )}

                <img
                  src={activeZoomItem.src}
                  onClick={handleImageClick}
                  onMouseMove={handleImageMouseMove}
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

                {project.attachments.length > 1 && !isDeepZoom && (
                  <button
                    type="button"
                    aria-label="Gambar berikutnya"
                    onClick={() =>
                      setZoomIndex(
                        (prev) => (prev + 1) % project.attachments.length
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