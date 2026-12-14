import { useState } from 'react';
import {
  MapPin,
  Mail,
  Copy,
  Check,
  FileDown,
  MessageCircle,
  ArrowUpRight,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { profile } from '../data/cvData';
import { SectionHeading } from './AboutTopology';
import Reveal from './Reveal';

const topics = [
  'Peluang Kerja / Magang',
  'Kolaborasi Proyek',
  'Diskusi Teknis',
  'Lainnya',
];

export default function ContactConsole() {
  const [copied, setCopied] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(topics[0]);
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: 'idle', text: '' });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const whatsappText = encodeURIComponent(
    `Halo ${profile.name}, saya melihat website portofolio Anda dan tertarik untuk berdiskusi mengenai ${selectedTopic.toLowerCase()}.`
  );
  const whatsappUrl = `https://wa.me/${profile.whatsapp}?text=${whatsappText}`;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!profile.web3formsKey) {
      setStatus({
        type: 'error',
        text: 'Access Key Web3Forms belum diisi di src/data/cvData.js.',
      });
      return;
    }

    setStatus({ type: 'loading', text: '' });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: profile.web3formsKey,
          subject: `[Portfolio] ${selectedTopic} — dari ${form.name}`,
          from_name: form.name,
          name: form.name,
          email: form.email,
          topic: selectedTopic,
          message: form.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus({
          type: 'success',
          text: `Pesan terkirim! Terima kasih ${form.name}, saya akan segera membalas ke ${form.email}.`,
        });
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus({
          type: 'error',
          text:
            result.message ||
            'Gagal mengirim pesan. Silakan coba lagi atau hubungi via WhatsApp/Email.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        text: 'Koneksi bermasalah. Pastikan terhubung ke internet lalu coba kembali.',
      });
    }
  };

  return (
    <section id="contact" className="wrap section">
      <SectionHeading code="03 • GET IN TOUCH" title="Mari Terhubung">
        Terbuka untuk peluang kerja, magang, maupun kolaborasi proyek.
      </SectionHeading>

      <Reveal>
        <div className="glass rounded-2xl p-6 sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            {/* KOLOM KIRI: Status Ketersediaan, Info Kontak, Unduh CV & Kanal Sosial */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <div className="space-y-6">
                {/* Kartu Status Ketersediaan (Ringkas Menyesuaikan Teks) */}
                <div className="inline-flex w-fit items-center gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-950/20 px-4 py-2.5">
                  <span className="relative flex h-2.5 w-2.5 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </span>
                  <span className="font-mono text-xs font-semibold tracking-wider text-emerald-300">
                    STATUS: OPEN TO OPPORTUNITIES
                  </span>
                </div>

                {/* Lokasi & Email */}
                <div className="space-y-3.5">
                  <div className="flex items-center gap-3 text-sm text-slate-200 sm:text-base">
                    <MapPin size={19} className="shrink-0 text-cyan-300" />
                    <span>{profile.location}</span>
                  </div>

                  <div className="flex items-center gap-3 text-sm sm:text-base">
                    <Mail size={19} className="shrink-0 text-cyan-300" />
                    <a
                      href={`mailto:${profile.email}`}
                      className="break-all font-medium text-cyan-200 transition hover:text-cyan-100"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>

                {/* Tombol Aksi Cepat: Salin Email & Unduh CV */}
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="secondary !min-h-11 !px-4 text-sm"
                  >
                    {copied ? (
                      <>
                        <Check size={16} className="text-emerald-400" />
                        <span className="text-emerald-300">Email Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy size={16} />
                        <span>Salin Email</span>
                      </>
                    )}
                  </button>

                  {profile.cvUrl && (
                    <a
                      href={profile.cvUrl}
                      download="CV-Abdillah-Fattah.pdf"
                      className="secondary !min-h-11 !border-cyan-500/50 !px-4 text-sm !text-cyan-200 hover:!border-cyan-400"
                    >
                      <FileDown size={16} />
                      <span>Unduh CV (PDF)</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Kanal Terhubung Langsung */}
              <div className="border-t border-slate-800/90 pt-5">
                <p className="mb-3 font-mono text-xs tracking-wider text-slate-400 uppercase">
                  Kanal Terhubung Langsung
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {profile.whatsapp && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="secondary !min-h-11 !border-emerald-500/40 !px-4 text-sm !text-emerald-300 hover:!border-emerald-400 hover:!bg-emerald-950/30"
                    >
                      <MessageCircle size={16} />
                      <span>WhatsApp</span>
                      <ArrowUpRight size={15} />
                    </a>
                  )}

                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="secondary !min-h-11 !px-4 text-sm"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight size={15} />
                  </a>

                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="secondary !min-h-11 !px-4 text-sm"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </div>

            {/* KOLOM KANAN: Form Kirim Pesan Langsung */}
            <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-7">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-200">
                  Topik Diskusi
                </label>
                <div className="flex flex-wrap gap-2">
                  {topics.map((topic) => {
                    const active = selectedTopic === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setSelectedTopic(topic)}
                        className={
                          'rounded-lg border px-3 py-1.5 text-xs font-semibold transition sm:text-sm ' +
                          (active
                            ? 'border-cyan-400 bg-cyan-400/15 text-cyan-200'
                            : 'border-slate-700/80 bg-slate-950/60 text-slate-300 hover:border-slate-500')
                        }
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-sm font-semibold text-slate-200"
                  >
                    Nama
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Nama Anda"
                    className="w-full rounded-xl border border-slate-700/90 bg-slate-950/75 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-sm font-semibold text-slate-200"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="nama@perusahaan.com"
                    className="w-full rounded-xl border border-slate-700/90 bg-slate-950/75 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-sm font-semibold text-slate-200"
                >
                  Pesan
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Tuliskan detail posisi, proyek, atau hal yang ingin didiskusikan..."
                  className="w-full resize-y rounded-xl border border-slate-700/90 bg-slate-950/75 px-4 py-3 text-sm leading-relaxed text-white placeholder-slate-500 transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={status.type === 'loading'}
                  className="primary disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status.type === 'loading' ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      <span>Mengirim Pesan...</span>
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      <span>Kirim Pesan</span>
                    </>
                  )}
                </button>

                <span className="font-mono text-xs text-slate-400">
                  Pesan langsung diteruskan ke kotak masuk Gmail.
                </span>
              </div>

              {status.type === 'success' && (
                <div
                  role="status"
                  className="mt-2 flex items-start gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-950/35 p-3.5 text-sm text-emerald-200"
                >
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-emerald-400"
                  />
                  <span>{status.text}</span>
                </div>
              )}

              {status.type === 'error' && (
                <div
                  role="alert"
                  className="mt-2 flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-950/35 p-3.5 text-sm text-rose-200"
                >
                  <AlertCircle
                    size={18}
                    className="mt-0.5 shrink-0 text-rose-400"
                  />
                  <span>{status.text}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </Reveal>
    </section>
  );
}