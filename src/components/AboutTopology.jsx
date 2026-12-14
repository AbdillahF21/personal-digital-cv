import { useState } from 'react';
import { GraduationCap, ChevronDown, Network } from 'lucide-react';
import { profile, experience } from '../data/cvData';
import Reveal from './Reveal';

export function SectionHeading({ code, title, children }) {
  return (
    <Reveal className="mb-7">
      <div className="section-kicker">{code}</div>
      <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {children && <p className="mt-2 text-slate-300">{children}</p>}
    </Reveal>
  );
}

export default function AboutTopology() {
  const [active, setActive] = useState(0);

  return (
    <section id="about" className="wrap section">
      <SectionHeading code="01 • PROFILE & JOURNEY" title="Profil & Pengalaman" />
      <div className="grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
        {/* Kolom Kiri: About & Education */}
        <Reveal direction="left">
          <article className="glass rounded-2xl p-5 sm:p-7">
            {/* Header Rata Kiri Sejajar dengan Kartu Sebelah */}
            <p className="font-mono text-xs tracking-widest text-emerald-300">
              IDENTITY VERIFIED
            </p>
            <h3 className="mt-2 mb-4 flex items-center gap-2 text-xl font-bold">
              <GraduationCap className="text-cyan-300" /> Tentang Saya
            </h3>

            {/* Foto di Kiri & Paragraf Rata Kanan-Kiri di Kanan */}
            <div className="about-intro items-start">
              <div className="profile-frame">
                <img
                  src={profile.photo}
                  onError={(e) => {
                    if (!e.currentTarget.src.endsWith(profile.fallback)) {
                      e.currentTarget.src = profile.fallback;
                    }
                  }}
                  alt="Foto Abdillah Fattah"
                />
                <span className="profile-scan" />
                <div className="profile-tag">AF / 001</div>
              </div>
              <div>
                <p className="text-justify leading-relaxed text-slate-300">
                  {profile.summary}
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-cyan-900 bg-cyan-950/30 p-4">
              <div className="font-bold">{profile.education}</div>
              <div className="text-sm text-slate-300">{profile.degree}</div>
              <div className="mt-2 font-mono text-sm text-cyan-200">
                {profile.period} · IPK 3.72/4.00
              </div>
            </div>

            <h4 className="mt-5 mb-3 font-semibold">Mata kuliah relevan</h4>
            <div className="flex flex-wrap gap-2">
              {profile.courses.map((c) => (
                <span className="chip" key={c}>
                  {c}
                </span>
              ))}
            </div>
          </article>
        </Reveal>

        {/* Kolom Kanan: Fiber-Optic Timeline (Experience) */}
        <Reveal direction="right" delay={0.08}>
          <article className="glass rounded-2xl p-5 sm:p-7">
            <h3 className="mb-5 flex items-center gap-2 text-xl font-bold">
              <Network className="text-emerald-300" /> Pengalaman dan Organisasi
            </h3>
            <div className="ml-2 border-l border-emerald-700 pl-4">
              {experience.map(([year, title, org, detail], i) => (
                <div key={title} className="relative mb-2">
                  <span
                    className={
                      'absolute top-5 -left-[21px] h-2.5 w-2.5 rounded-full border border-emerald-300 ' +
                      (active === i
                        ? 'bg-emerald-300 shadow-[0_0_12px_#34d399]'
                        : 'bg-slate-900')
                    }
                  />
                  <button
                    type="button"
                    className="flex min-h-11 w-full items-center justify-between gap-3 rounded-lg p-2 text-left hover:bg-white/5"
                    aria-expanded={active === i}
                    aria-controls={'exp-' + i}
                    onClick={() => setActive(active === i ? -1 : i)}
                  >
                    <span>
                      <span className="block font-mono text-sm text-emerald-300">
                        {year}
                      </span>
                      <strong>{title}</strong>
                    </span>
                    <ChevronDown
                      size={18}
                      className={
                        active === i
                          ? 'shrink-0 rotate-180 transition-transform'
                          : 'shrink-0 transition-transform'
                      }
                    />
                  </button>

                  <div
                    id={'exp-' + i}
                    hidden={active !== i}
                    className="px-2 pb-3 text-sm leading-relaxed text-slate-300"
                  >
                    <strong className="block text-cyan-200">{org}</strong>
                    {Array.isArray(detail) ? (
                      <ul className="mt-2 list-disc space-y-1.5 pl-4 text-slate-300 marker:text-emerald-400">
                        {detail.map((point, idx) => (
                          <li key={idx}>{point}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-1.5">{detail}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}