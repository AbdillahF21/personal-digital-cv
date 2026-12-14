import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Trophy,
  Code2,
  Settings,
  RadioTower,
  Cable,
  ScanLine,
  Monitor,
  Activity,
  Network,
  Globe,
  Layers,
  Wrench,
  GraduationCap,
  FolderKanban,
  Cpu,
} from 'lucide-react';
import {
  projects,
  certificates,
  achievements,
  coreSkills,
  languages,
  toolGroups,
  educationList,
} from '../data/cvData';
import { SectionHeading } from './AboutTopology';
import ProjectModal from './ProjectModal';
import CertificateModal from './CertificateModal';
import AchievementModal from './AchievementModal';
import Reveal from './Reveal';

// Ubah teks 'label' di dalam array ini jika ingin mengganti nama menu tab secara manual
const tabs = [
  { label: 'Projects', icon: FolderKanban },
  { label: 'Certificates', icon: Award },
  { label: 'Achievements', icon: Trophy },
  { label: 'Skills & Tools', icon: Settings },
  { label: 'Education', icon: GraduationCap },
];

const filters = ['All', 'Telecom & RF', 'Network & Web', 'AIoT'];
const icons = [Monitor, Cpu, RadioTower, Activity, Cable, Network, RadioTower, ScanLine];

const skillIconMap = {
  radio: RadioTower,
  cable: Cable,
  network: Network,
  code: Code2,
};

// Komponen Badge Bendera (SVG Tajam di Semua Perangkat)
function FlagBadge({ code, label }) {
  return (
    <div
      title={label}
      className="flex h-7 w-10 shrink-0 overflow-hidden rounded-md border border-slate-600/80 shadow-sm"
    >
      {code === 'id' ? (
        <svg
          viewBox="0 0 60 36"
          aria-label="Bendera Indonesia"
          className="h-full w-full"
        >
          <rect width="60" height="18" y="0" fill="#CE1126" />
          <rect width="60" height="18" y="18" fill="#FFFFFF" />
        </svg>
      ) : (
        <svg
          viewBox="0 0 60 36"
          aria-label="Bendera Inggris"
          className="h-full w-full"
        >
          <rect width="60" height="36" fill="#012169" />
          <path d="M0,0 L60,36 M60,0 L0,36" stroke="#FFFFFF" strokeWidth="7" />
          <path d="M0,0 L60,36 M60,0 L0,36" stroke="#C8102E" strokeWidth="4" />
          <path d="M30,0 V36 M0,18 H60" stroke="#FFFFFF" strokeWidth="11" />
          <path d="M30,0 V36 M0,18 H60" stroke="#C8102E" strokeWidth="6" />
        </svg>
      )}
    </div>
  );
}

// Komponen Kartu Badge Tool
function ToolBadgeCard({ tool }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="glass group flex flex-col items-center justify-center rounded-xl border border-slate-700/75 p-3.5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-500/60 hover:bg-[#132033]">
      <div
        className={
          'mb-2.5 flex h-12 w-12 items-center justify-center rounded-xl border bg-slate-950/90 p-2 shadow-inner transition-transform duration-200 group-hover:scale-105 ' +
          (tool.accent || 'border-cyan-500/40 text-cyan-300')
        }
      >
        {tool.logo && !imgError ? (
          <img
            src={tool.logo}
            onError={() => setImgError(true)}
            alt={`Logo ${tool.name}`}
            className="h-full w-full object-contain"
          />
        ) : (
          <span className="font-mono text-sm font-extrabold tracking-tight">
            {tool.code}
          </span>
        )}
      </div>

      <div className="text-xs leading-snug font-bold text-slate-100 sm:text-sm">
        {tool.name}
      </div>
      <div className="mt-0.5 font-mono text-[10px] text-slate-400 sm:text-[11px]">
        {tool.tag}
      </div>
    </div>
  );
}

// Komponen Badge Logo Pendidikan
function EducationLogoBadge({ logo, institution }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-cyan-500/35 bg-slate-950/90 p-2 shadow-[0_0_16px_rgba(6,182,212,0.12)] sm:h-20 sm:w-20">
      {logo && !imgError ? (
        <img
          src={logo}
          onError={() => setImgError(true)}
          alt={`Logo ${institution}`}
          className="h-full w-full object-contain"
        />
      ) : (
        <GraduationCap size={28} className="text-cyan-300" />
      )}
    </div>
  );
}

export default function PortfolioTabs() {
  const [tab, setTab] = useState(0);
  const [filter, setFilter] = useState('All');
  const [skillMode, setSkillMode] = useState('skills'); // 'skills' | 'tools'
  const [project, setProject] = useState(null);
  const [certificate, setCertificate] = useState(null);
  const [achievement, setAchievement] = useState(null);
  const reduce = useReducedMotion();

  return (
    <section id="portfolio" className="wrap section">
      <SectionHeading code="02 • PORTFOLIO & CREDENTIALS" title="Portofolio">
        Proyek, sertifikasi, penghargaan, keahlian teknis, dan riwayat pendidikan.
      </SectionHeading>

      {/* Kotak Pilihan Menu Utama + Ikon Masing-Masing (Simetris di Tengah) */}
      <Reveal>
        <div className="mb-5 flex justify-center">
          <div
            role="tablist"
            aria-label="Portfolio"
            className="glass grid w-full grid-cols-2 gap-1.5 rounded-xl p-1.5 sm:inline-grid sm:w-auto sm:grid-cols-5"
            onKeyDown={(e) => {
              const total = tabs.length;
              const next = {
                ArrowRight: (tab + 1) % total,
                ArrowLeft: (tab - 1 + total) % total,
                Home: 0,
                End: total - 1,
              }[e.key];
              if (next !== undefined) {
                e.preventDefault();
                setTab(next);
                document.getElementById('portfolio-tab-' + next)?.focus();
              }
            }}
          >
            {tabs.map((item, i) => {
              const TabIcon = item.icon;
              return (
                <button
                  key={item.label}
                  role="tab"
                  id={'portfolio-tab-' + i}
                  aria-selected={i === tab}
                  aria-controls="portfolio-panel"
                  tabIndex={i === tab ? 0 : -1}
                  onClick={() => setTab(i)}
                  className={
                    'flex min-h-11 items-center justify-center gap-2 rounded-lg px-3.5 text-center text-sm font-semibold transition-colors last:col-span-2 sm:px-4.5 sm:last:col-span-1 ' +
                    (i === tab
                      ? 'bg-cyan-300/15 text-cyan-200'
                      : 'text-slate-300 hover:bg-white/5')
                  }
                >
                  <TabIcon size={16} className="shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      <div
        role="tabpanel"
        id="portfolio-panel"
        aria-labelledby={'portfolio-tab-' + tab}
        tabIndex={0}
      >
        <motion.div
          key={tab}
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
        >
          {/* TAB 0: PROJECTS */}
          {tab === 0 && (
            <>
              <Reveal>
                <div
                  className="mb-6 flex flex-wrap justify-center gap-2"
                  aria-label="Filter kategori"
                >
                  {filters.map((f) => (
                    <button
                      key={f}
                      aria-pressed={filter === f}
                      onClick={() => setFilter(f)}
                      className={
                        'secondary ' +
                        (filter === f ? '!border-cyan-500 !text-cyan-200' : '')
                      }
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </Reveal>

              <div className="grid gap-4 sm:grid-cols-2">
                {projects.map((p, i) => {
                  const Icon = icons[i % icons.length];
                  return (
                    (filter === 'All' || filter === p.category) && (
                      <Reveal
                        key={p.title}
                        delay={(i % 2) * 0.08}
                        className="h-full"
                      >
                        <article className="glass flex h-full flex-col rounded-2xl p-5 sm:p-6">
                          <div className="mb-4 flex items-center justify-between gap-3">
                            <div className="rounded-xl bg-cyan-300/10 p-3 text-cyan-200">
                              <Icon size={24} />
                            </div>
                            <span className="chip">{p.category}</span>
                          </div>
                          <p className="font-mono text-sm text-emerald-300">
                            {p.meta}
                          </p>
                          <h3 className="mt-1 text-xl font-bold">{p.title}</h3>
                          <p className="mt-2 mb-3 text-slate-300">{p.desc}</p>
                          <button
                            aria-label={'Detail: ' + p.title}
                            onClick={() => setProject(p)}
                            className="mt-auto flex min-h-11 w-fit items-center gap-2 rounded text-sm font-semibold text-cyan-200"
                          >
                            Detail <ArrowUpRight size={16} />
                          </button>
                        </article>
                      </Reveal>
                    )
                  );
                })}
              </div>
            </>
          )}

          {/* TAB 1: CERTIFICATES */}
          {tab === 1 && (
            <div className="grid gap-4 sm:grid-cols-2">
              {certificates.map((cert, i) => (
                <Reveal key={cert.title} delay={(i % 2) * 0.08} className="h-full">
                  <article className="glass flex h-full flex-col rounded-2xl p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <p className="mb-1.5 flex items-center gap-1.5 font-mono text-xs text-emerald-300 sm:text-sm">
                          <Award size={15} className="shrink-0 text-cyan-300" />
                          <span className="truncate">{cert.issuer}</span>
                        </p>
                        <h3 className="text-lg leading-snug font-bold text-white">
                          {cert.title}
                        </h3>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <span className="chip">{cert.year}</span>
                        </div>
                      </div>

                      {cert.badge && (
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-cyan-500/35 bg-slate-950/90 p-1.5 shadow-[0_0_16px_rgba(6,182,212,0.12)] sm:h-20 sm:w-20">
                          <img
                            src={cert.badge}
                            onError={(e) => {
                              e.currentTarget.src = '/images/placeholder.svg';
                            }}
                            alt={`Badge ${cert.title}`}
                            className="h-full w-full object-contain"
                          />
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      aria-label={'Detail sertifikat: ' + cert.title}
                      onClick={() => setCertificate(cert)}
                      className="mt-auto flex min-h-11 w-fit items-center gap-2 pt-3 text-sm font-semibold text-cyan-200 hover:text-cyan-100"
                    >
                      Detail <ArrowUpRight size={16} />
                    </button>
                  </article>
                </Reveal>
              ))}
            </div>
          )}

          {/* TAB 2: ACHIEVEMENTS */}
          {tab === 2 && (
            <div className="grid gap-4 sm:grid-cols-2">
              {achievements.map((ach, i) => (
                <Reveal key={ach.title} delay={(i % 2) * 0.08} className="h-full">
                  <article className="glass flex h-full flex-col rounded-2xl p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <p className="mb-1.5 flex items-center gap-1.5 font-mono text-xs text-emerald-300 sm:text-sm">
                          <Trophy size={15} className="shrink-0 text-cyan-300" />
                          <span className="truncate">{ach.organizer}</span>
                        </p>
                        <h3 className="text-lg leading-snug font-bold text-white">
                          {ach.title}
                        </h3>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <span className="chip">{ach.year}</span>
                        </div>
                      </div>

                      {ach.badge && (
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-cyan-500/35 bg-slate-950/90 p-1.5 shadow-[0_0_16px_rgba(6,182,212,0.12)] sm:h-20 sm:w-20">
                          <img
                            src={ach.badge}
                            onError={(e) => {
                              e.currentTarget.src = '/images/placeholder.svg';
                            }}
                            alt={`Badge ${ach.title}`}
                            className="h-full w-full object-contain"
                          />
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      aria-label={'Detail penghargaan: ' + ach.title}
                      onClick={() => setAchievement(ach)}
                      className="mt-auto flex min-h-11 w-fit items-center gap-2 pt-3 text-sm font-semibold text-cyan-200 hover:text-cyan-100"
                    >
                      Detail <ArrowUpRight size={16} />
                    </button>
                  </article>
                </Reveal>
              ))}
            </div>
          )}

          {/* TAB 3: SKILLS & TOOLS */}
          {tab === 3 && (
            <>
              <Reveal>
                <div
                  className="mb-6 flex flex-wrap justify-center gap-2"
                  aria-label="Pilih tampilan Skills atau Tools"
                >
                  <button
                    type="button"
                    aria-pressed={skillMode === 'skills'}
                    onClick={() => setSkillMode('skills')}
                    className={
                      'secondary ' +
                      (skillMode === 'skills'
                        ? '!border-cyan-500 !text-cyan-200'
                        : '')
                    }
                  >
                    <Layers size={16} /> Core Skills
                  </button>
                  <button
                    type="button"
                    aria-pressed={skillMode === 'tools'}
                    onClick={() => setSkillMode('tools')}
                    className={
                      'secondary ' +
                      (skillMode === 'tools'
                        ? '!border-cyan-500 !text-cyan-200'
                        : '')
                    }
                  >
                    <Wrench size={16} /> Tools & Stack
                  </button>
                </div>
              </Reveal>

              {skillMode === 'skills' ? (
                <div className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {coreSkills.map((pillar, i) => {
                      const PillarIcon = skillIconMap[pillar.icon] || Code2;
                      return (
                        <Reveal
                          key={pillar.title}
                          delay={(i % 2) * 0.08}
                          className="h-full"
                        >
                          <article className="glass flex h-full flex-col rounded-2xl p-5 sm:p-6">
                            <div className="mb-3 flex items-center gap-3">
                              <div className="rounded-xl bg-cyan-300/10 p-2.5 text-cyan-300">
                                <PillarIcon size={22} />
                              </div>
                              <h3 className="text-lg font-bold text-white">
                                {pillar.title}
                              </h3>
                            </div>

                            <ul className="mt-1 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-300 marker:text-emerald-400">
                              {pillar.points.map((pt, idx) => (
                                <li key={idx}>{pt}</li>
                              ))}
                            </ul>
                          </article>
                        </Reveal>
                      );
                    })}
                  </div>

                  <Reveal delay={0.12}>
                    <article className="glass rounded-2xl p-5 sm:px-6 sm:py-5">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="rounded-xl bg-emerald-300/10 p-2.5 text-emerald-300">
                            <Globe size={20} />
                          </div>
                          <div>
                            <h3 className="text-base font-bold text-white">
                              Kemampuan Bahasa
                            </h3>
                            <p className="font-mono text-xs text-slate-400">
                              Communication & Technical Documentation
                            </p>
                          </div>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                          {languages.map((lang) => (
                            <div
                              key={lang.name}
                              className="flex items-center justify-between gap-5 rounded-xl border border-slate-700/80 bg-slate-950/60 px-4 py-2.5"
                            >
                              <div>
                                <div className="text-sm font-bold text-slate-100">
                                  {lang.name}
                                </div>
                                <div className="mt-0.5 font-mono text-xs text-cyan-300">
                                  {lang.level}
                                </div>
                              </div>

                              <FlagBadge code={lang.flag} label={lang.name} />
                            </div>
                          ))}
                        </div>
                      </div>
                    </article>
                  </Reveal>
                </div>
              ) : (
                <div className="space-y-6">
                  {toolGroups.map((grp, gIdx) => (
                    <Reveal key={grp.group} delay={gIdx * 0.06}>
                      <div>
                        <div className="section-kicker mb-3.5 uppercase">
                          {grp.group}
                        </div>
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
                          {grp.items.map((tool) => (
                            <ToolBadgeCard key={tool.name} tool={tool} />
                          ))}
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              )}
            </>
          )}

          {/* TAB 4: EDUCATION */}
          {tab === 4 && (
            <div className="grid gap-4 sm:grid-cols-2">
              {educationList.map((edu, i) => (
                <Reveal
                  key={edu.institution}
                  delay={(i % 2) * 0.08}
                  className="h-full"
                >
                  <article className="glass flex h-full flex-col justify-between rounded-2xl p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <p className="mb-1.5 flex items-center gap-1.5 font-mono text-xs text-emerald-300 sm:text-sm">
                          <GraduationCap
                            size={16}
                            className="shrink-0 text-cyan-300"
                          />
                          <span>{edu.level}</span>
                        </p>
                        <h3 className="text-lg leading-snug font-bold text-white sm:text-xl">
                          {edu.institution}
                        </h3>
                        <p className="mt-1.5 text-sm text-slate-300 sm:text-base">
                          {edu.program}
                        </p>
                      </div>

                      <EducationLogoBadge
                        logo={edu.logo}
                        institution={edu.institution}
                      />
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2 pt-2">
                      <span className="chip font-mono text-xs text-cyan-200">
                        {edu.period}
                      </span>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* Modal Detail Proyek */}
      <ProjectModal project={project} onClose={() => setProject(null)} />

      {/* Modal Detail Sertifikat */}
      <CertificateModal
        certificate={certificate}
        onClose={() => setCertificate(null)}
      />

      {/* Modal Detail Penghargaan */}
      <AchievementModal
        achievement={achievement}
        onClose={() => setAchievement(null)}
      />
    </section>
  );
}