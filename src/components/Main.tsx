import { useEffect, useState } from "react";
import { X, Building2, Lock, BookOpen, Brain, Briefcase, Clock, Code2, Database, ExternalLink, GraduationCap, Github, Image as ImageIcon, Layout, Server, Wrench } from "lucide-react";
import { education, experience, highlights, profile, projects, skills } from "../data";
import { Card, Reveal, Section, Tag } from "./ui";
import { TimelineLine } from "./Extras";

const icons = { graduation: GraduationCap, code: Code2, clock: Clock, book: BookOpen, brain: Brain, layout: Layout, server: Server, database: Database, wrench: Wrench } as const;
type IconKey = keyof typeof icons;

export function About() {
  return (
    <Section id="about" title="About Me">
      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <Reveal className="space-y-4 leading-relaxed">{profile.about.map((p) => <p key={p}>{p}</p>)}</Reveal>
        <div className="grid grid-cols-2 gap-4">
          {highlights.map((h, n) => {
            const Icon = icons[h.icon as IconKey];
            return (
              <Reveal key={h.label} delay={n * 100}>
                <Card className="h-full p-5">
                  <Icon className="text-sky-400" size={26} />
                  <p className="mt-3 font-display text-sm font-semibold text-white">{h.label}</p>
                  <p className="mt-1 text-xs text-slate-500">{h.note}</p>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" title="Technical Skills" subtitle="The languages, frameworks and tools I work with.">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, n) => {
          const Icon = icons[g.icon as IconKey];
          return (
            <Reveal key={g.group} delay={(n % 3) * 100}>
              <Card className="h-full">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl grad-bg text-white shadow-[0_8px_24px_-8px_rgba(37,99,235,.8)]"><Icon size={21} /></span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs text-slate-400">{g.items.length} skills</span>
                </div>
                <h3 className="mt-4 font-display font-semibold text-white">{g.group}</h3>
                <div className="mt-4 flex flex-wrap gap-2">{g.items.map((i) => <Tag key={i}>{i}</Tag>)}</div>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="relative space-y-6 pl-6 sm:pl-8">
        <TimelineLine />
        {experience.map((e) => (
          <Reveal key={e.role + e.company}>
            <div className="relative">
              <span className="dot-pulse -left-[2.15rem] top-6 grid h-6 w-6 place-items-center rounded-full grad-bg sm:-left-[2.65rem]"><Briefcase size={13} className="text-white" /></span>
              <Card>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-white">{e.role}</h3>
                  <span className="text-sm text-sky-300">{e.duration}</span>
                </div>
                <p className="mt-1 text-slate-400">{e.company}</p>
                <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-sky-400">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <div className="mt-5 flex flex-wrap gap-2">{e.tech.map((t) => <Tag key={t}>{t}</Tag>)}</div>
              </Card>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function ProjectModal({ p, onClose }: { p: (typeof projects)[number]; onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", k);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = prev; };
  }, [onClose]);
  return (
    <div className="modal-bg fixed inset-0 z-[90] grid place-items-center bg-black/70 p-4 backdrop-blur-sm" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={p.title} onClick={(e) => e.stopPropagation()} className="modal-box relative max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-sky-500/30 bg-panel p-6 shadow-[0_30px_80px_-20px_rgba(37,99,235,.5)]">
        <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition hover:text-white"><X size={18} /></button>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-200">{p.company ? <Building2 size={14} /> : <Code2 size={14} />}{p.company ? "Company project" : "Project"}</span>
        <h3 className="mt-3 pr-10 font-display text-xl font-bold text-white">{p.title}</h3>
        <p className="mt-3 leading-relaxed text-slate-300">{p.description}</p>
        <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-sky-300">Tech stack</p>
        <div className="mt-2 flex flex-wrap gap-2">{p.tech.map((t) => <Tag key={t}>{t}</Tag>)}</div>
        {p.company ? (
          <p className="mt-5 inline-flex items-center gap-2 text-xs text-sky-200"><Lock size={14} /> Built at company · source and screenshots confidential</p>
        ) : p.github ? (
          <a href={p.github} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-sky-400/60"><Github size={16} /> GitHub <ExternalLink size={13} /></a>
        ) : null}
      </div>
    </div>
  );
}

export function Projects() {
  const [sel, setSel] = useState<number | null>(null);
  return (
    <Section id="projects" title="Projects" subtitle="Professional, academic and personal work, built end to end.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, n) => (
          <Reveal key={p.title} delay={(n % 3) * 120}>
            <div role="button" tabIndex={0} aria-label={`View details: ${p.title}`} onClick={() => setSel(n)} onKeyDown={(e) => { if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); setSel(n); } }} className="h-full cursor-pointer rounded-2xl">
            <Card className="flex h-full flex-col p-0">
              <div className="grid h-28 place-items-center overflow-hidden rounded-t-2xl bg-gradient-to-br from-blue-900/40 to-cyan-700/20">
                {p.image ? <img src={p.image} alt={`${p.title} screenshot`} className="h-full w-full object-cover" /> : <div className="text-center text-slate-400">{p.company ? <Building2 className="mx-auto mb-1 text-sky-300" size={28} strokeWidth={1.3} /> : <Code2 className="mx-auto mb-1 text-sky-300" size={28} strokeWidth={1.3} />}<p className="text-xs font-medium uppercase tracking-widest">{p.company ? "Company Project" : "Personal Project"}</p></div>}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-base font-semibold leading-snug text-white">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{p.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">{p.tech.slice(0, 5).map((t) => <Tag key={t}>{t}</Tag>)}{p.tech.length > 5 && <Tag>+{p.tech.length - 5}</Tag>}</div>
                <p className="mt-3 text-xs font-medium text-sky-300/80">View details →</p>
                {p.company ? (
                  <p className="mt-4 inline-flex w-fit items-center gap-2 rounded-lg border border-sky-400/30 bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-200"><Lock size={15} /> Company project · confidential</p>
                ) : p.github ? (
                  <a href={p.github} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="mt-4 inline-flex w-fit items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-sky-400/60">
                  <Github size={16} /> GitHub <ExternalLink size={13} />
                </a>
                ) : null}
              </div>
            </Card>
            </div>
          </Reveal>
        ))}
      </div>
      {sel !== null && <ProjectModal p={projects[sel]} onClose={() => setSel(null)} />}
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" title="Education">
      <div className="grid gap-6 md:grid-cols-3">
        {education.map((e, n) => (
          <Reveal key={e.degree} delay={n * 120}>
            <Card className="h-full">
              <GraduationCap className="text-sky-400" size={28} />
              <h3 className="mt-3 font-display text-lg font-semibold text-white">{e.degree}</h3>
              <p className="mt-1 text-slate-300">{e.college}</p>
              <p className="text-sm text-slate-400">{e.detail}</p>
              <p className="mt-2 text-sm text-sky-300">{e.duration}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
