import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  X,
  ZoomIn,
  ZoomOut,
  ShieldCheck,
  ExternalLink,
  Award,
} from 'lucide-react';

export default function CertificateModal({ certificate, onClose }) {
  const dialogRef = useRef(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [panOrigin, setPanOrigin] = useState('50% 50%');

  useEffect(() => {
    setIsZoomed(false);
    setPanOrigin('50% 50%');
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (certificate) {
      if (!dialog.open) dialog.showModal();
      dialog.scrollTop = 0;
    } else if (dialog.open) {
      dialog.close();
    }
  }, [certificate]);

  // Kunci scroll halaman belakang selama modal terbuka
  useEffect(() => {
    if (!certificate) return;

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
  }, [certificate]);

  if (!certificate) return null;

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
    if (!isZoomed) {
      setPanOrigin(calculateOrigin(e));
      setIsZoomed(true);
    } else {
      setIsZoomed(false);
      setPanOrigin('50% 50%');
    }
  };

  const handleImageMouseMove = (e) => {
    if (!isZoomed) return;
    setPanOrigin(calculateOrigin(e));
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onCancel={(e) => {
        if (isZoomed) {
          e.preventDefault();
          setIsZoomed(false);
        }
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="modal !w-[min(680px,calc(100%-2rem))] overscroll-contain overflow-y-auto p-0 shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
    >
      <div className="p-5 sm:p-7">
        {/* Header Atas Modal */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="chip font-mono text-xs text-emerald-300">
              {certificate.issuer}
            </span>
            <span className="font-mono text-xs text-cyan-300 sm:text-sm">
              · {certificate.year}
            </span>
          </div>

          <button
            type="button"
            aria-label="Tutup modal sertifikat"
            onClick={onClose}
            className="secondary !h-10 !w-10 !min-w-10 !p-0 text-slate-300 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="mt-5"
        >
          {/* Judul + Badge Kecil */}
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-xl leading-snug font-extrabold tracking-tight text-white sm:text-2xl">
              {certificate.title}
            </h3>

            {certificate.badge && (
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-cyan-500/40 bg-slate-950 p-1.5 shadow-[0_0_20px_rgba(6,182,212,0.15)] sm:h-16 sm:w-16">
                <img
                  src={certificate.badge}
                  onError={(e) => {
                    e.currentTarget.src = '/images/placeholder.svg';
                  }}
                  alt={`Badge ${certificate.title}`}
                  className="h-full w-full object-contain"
                />
              </div>
            )}
          </div>

          {/* Area Cover Sertifikat dengan Direct Interactive Zoom In/Out */}
          {certificate.certImage && (
            <div className="mt-5 overflow-hidden rounded-xl border border-cyan-800/70 bg-[#070c14]">
              {/* Bar Kontrol Zoom */}
              <div className="flex items-center justify-between border-b border-slate-800 bg-[#0b1320] px-3.5 py-2">
                <span className="font-mono text-[11px] text-slate-400 sm:text-xs">
                  {isZoomed
                    ? 'Gerakkan kursor untuk menggeser · Klik untuk perkecil'
                    : 'Klik gambar sertifikat untuk memperbesar (Zoom)'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setIsZoomed((prev) => !prev);
                    setPanOrigin('50% 50%');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-md border border-cyan-500/40 bg-cyan-950/50 px-2.5 py-1 font-mono text-xs text-cyan-200 transition hover:border-cyan-400"
                >
                  {isZoomed ? (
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

              {/* Gambar Cover Sertifikat */}
              <div className="relative flex items-center justify-center overflow-hidden bg-slate-950 p-2 sm:p-3">
                <img
                  src={certificate.certImage}
                  onClick={handleImageClick}
                  onMouseMove={handleImageMouseMove}
                  onError={(e) => {
                    e.currentTarget.src = '/images/placeholder.svg';
                  }}
                  alt={`Sertifikat ${certificate.title}`}
                  style={{
                    transformOrigin: panOrigin,
                    transform: isZoomed ? 'scale(2.2)' : 'scale(1)',
                  }}
                  className={
                    'max-h-80 w-auto max-w-full rounded-lg object-contain transition-transform duration-150 ease-out select-none ' +
                    (isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in')
                  }
                />
              </div>
            </div>
          )}

          {/* Penjelasan Sertifikat */}
          <div className="mt-5">
            <p className="text-justify text-sm leading-relaxed text-slate-300 sm:text-base">
              {certificate.desc}
            </p>

            {/* Chip Kompetensi */}
            {Array.isArray(certificate.topics) && certificate.topics.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {certificate.topics.map((topic) => (
                  <span key={topic} className="chip text-xs">
                    {topic}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Tombol Verifikasi Keaslian Sertifikat */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5">
            <span className="flex items-center gap-1.5 font-mono text-xs text-slate-400">
              <Award size={15} className="text-emerald-300" />
              Kredensial Terverifikasi
            </span>

            {certificate.verifyUrl && (
              <a
                href={certificate.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="primary"
              >
                <ShieldCheck size={18} />
                Verifikasi Keaslian
                <ExternalLink size={15} />
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </dialog>
  );
}