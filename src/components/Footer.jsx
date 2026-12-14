import { ArrowUp, MapPin, Mail, MessageCircle, Radio } from 'lucide-react';
import { profile } from '../data/cvData';

const quickLinks = [
  { code: '00', label: 'Home', href: '#home' },
  { code: '01', label: 'Profil & Journey', href: '#about' },
  { code: '02', label: 'Portfolio & Credentials', href: '#portfolio' },
  { code: '03', label: 'Get in Touch', href: '#contact' },
];

export default function Footer() {
  const scrollToTop = (e) => {
    if (e) e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappUrl = profile.whatsapp
    ? `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(
        `Halo ${profile.name}, saya mengunjungi website portofolio Anda.`
      )}`
    : '';

  return (
    <footer className="mt-16 border-t border-slate-800/90 bg-[#060b13]/85 backdrop-blur-md">
      <div className="wrap py-10 sm:py-12">
        {/* BAGIAN UTAMA FOOTER: 3 KOLOM SEJAJAR */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Kolom 1: Brand & Spesialisasi */}
          <div className="space-y-3 lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-lg border border-cyan-500/30 bg-cyan-950/30 px-2.5 py-1 font-mono text-xs text-cyan-300">
              <Radio size={13} className="text-emerald-400" />
              <span>AF · TELECOM & NETWORK</span>
            </div>

            <h2 className="text-xl font-extrabold tracking-tight text-white">
              {profile.name}
            </h2>

            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Telecommunication & RF Engineering · Enterprise Networking · AIoT
              Development · Frontend Builder.
            </p>

            <p className="flex items-center gap-2 pt-1 text-xs text-slate-400">
              <MapPin size={14} className="shrink-0 text-cyan-300" />
              <span>{profile.location}</span>
            </p>
          </div>

          {/* Kolom 2: Navigasi Cepat */}
          <div className="lg:col-span-3">
            <p className="mb-3 font-mono text-xs font-semibold tracking-wider text-slate-300 uppercase">
              Navigasi Cepat
            </p>
            <ul className="space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item.code}>
                  <a
                    href={item.href}
                    onClick={item.href === '#top' ? scrollToTop : undefined}
                    className="group inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-cyan-200"
                  >
                    <span className="font-mono text-xs text-emerald-400/90 transition group-hover:text-emerald-300">
                      {item.code} ·
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 3: Kanal Sosial & Status Telemetri Node */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-4 lg:items-end lg:text-right">
            <div>
              <p className="mb-3 font-mono text-xs font-semibold tracking-wider text-slate-300 uppercase">
                Terhubung
              </p>

              {/* Deretan Tombol Ikon Sosial Kompak */}
              <div className="flex flex-wrap items-center gap-2.5 lg:justify-end">
                {profile.github && (
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    title="GitHub"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/80 text-slate-300 transition hover:-translate-y-0.5 hover:border-cyan-400/60 hover:text-cyan-200"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-4.5 w-4.5"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                      />
                    </svg>
                  </a>
                )}

                {profile.linkedin && (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    title="LinkedIn"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/80 text-slate-300 transition hover:-translate-y-0.5 hover:border-cyan-400/60 hover:text-cyan-200"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-4.5 w-4.5"
                      aria-hidden="true"
                    >
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                  </a>
                )}

                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    title="WhatsApp"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/80 text-slate-300 transition hover:-translate-y-0.5 hover:border-emerald-400/60 hover:text-emerald-300"
                  >
                    <MessageCircle size={18} />
                  </a>
                )}

                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Email"
                  title={profile.email}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/80 text-slate-300 transition hover:-translate-y-0.5 hover:border-cyan-400/60 hover:text-cyan-200"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>

            {/* Indikator Status Node */}
            <div className="inline-flex w-fit items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-1.5 font-mono text-xs">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              <span className="text-emerald-300">SYSTEM ONLINE</span>
              <span className="text-slate-600">|</span>
              <span className="text-slate-400">SEMARANG-ID</span>
            </div>
          </div>
        </div>

        {/* SUB-FOOTER: HAK CIPTA + TECH STACK DI KIRI, TOMBOL BACK TO TOP KECIL DI KANAN */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-6 sm:flex-row">
          <p className="text-center font-mono text-xs text-slate-400 sm:text-left">
            © {new Date().getFullYear()} {profile.name}
            <span className="mx-2 text-slate-600"></span>
            <span className="text-slate-500">
              
            </span>
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Kembali ke atas"
            className="secondary !min-h-9 !rounded-lg !px-3.5 font-mono text-xs text-cyan-200 hover:!border-cyan-400 hover:!text-white"
          >
            <ArrowUp size={14} />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}