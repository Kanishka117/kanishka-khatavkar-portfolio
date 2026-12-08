import { Download, FolderGit2, Github, GraduationCap, Linkedin, Mail, Timer, User } from "lucide-react";
import { profile } from "../data";
import { Typewriter } from "./ui";
import { ParticleNetwork } from "./Extras";

const btn = "inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition hover:scale-[1.03]";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <ParticleNetwork />
      <div className="pointer-events-none absolute -left-40 top-0 h-[28rem] w-[28rem] rounded-full animate-blob bg-blue-600/25 blur-[130px]" />
      <div className="pointer-events-none absolute -right-32 top-48 h-96 w-96 rounded-full animate-blob2 bg-cyan-500/10 blur-[130px]" />
      <div className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-[1.5fr_1fr]">
        <div className="hero-stagger">
          <div className="mb-6 h-40 w-40 rounded-full p-[3px] spin-ring shadow-[0_0_40px_-6px_rgba(37,99,235,.6)] sm:h-44 sm:w-44">
            <div className="grid h-full w-full place-items-center overflow-hidden rounded-full bg-panel">
              {profile.photo ? <img src={profile.photo} alt={profile.name} className="h-full w-full object-cover object-[50%_25%]" /> : <User size={52} strokeWidth={1.3} className="text-slate-500" aria-label="Profile photo placeholder" />}
            </div>
          </div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-200 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-emerald-400" /> Available for Opportunities
          </p>
          <p className="text-sm font-medium tracking-widest text-sky-300">HELLO, I'M</p>
          <h1 className="mt-2 font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">{profile.name}</h1>
          <p className="mt-2 min-h-[2.4rem] font-display text-2xl font-semibold grad-text sm:text-3xl"><Typewriter words={[profile.title, "Java Full Stack Developer", "Python & ML Enthusiast", "Problem Solver"]} /></p>
          <p className="mt-5 max-w-xl leading-relaxed text-slate-400">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={profile.resume} download className={`${btn} shine text-white grad-bg shadow-lg shadow-blue-900/50 hover:brightness-110`}><Download size={17} /> Download Resume</a>
            <a href="#projects" className={`${btn} border border-white/10 bg-white/5 text-white backdrop-blur hover:border-sky-400/60`}><FolderGit2 size={17} /> View My Projects</a>
            <a href="#contact" className={`${btn} border border-white/10 bg-white/5 text-white backdrop-blur hover:border-sky-400/60`}><Mail size={17} /> Contact Me</a>
          </div>
          <div className="mt-6 flex gap-3">
            {[{ i: Github, l: "GitHub", h: profile.github }, { i: Linkedin, l: "LinkedIn", h: profile.linkedin }].map(({ i: Icon, l, h }) => (
              <a key={l} href={h} target="_blank" rel="noreferrer" aria-label={l} className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-sky-400/60 hover:text-white hover:shadow-[0_0_20px_-4px_rgba(37,99,235,.7)]"><Icon size={19} /></a>
            ))}
          </div>
        </div>
        <div className="hidden space-y-4 lg:block">
          {[{ i: Timer, t: "7 Months", s: "Professional experience" }, { i: GraduationCap, t: "Computer Science and Engineering", s: "Yashoda Technical Campus" }, { i: FolderGit2, t: "Java Full Stack Development", s: "Certified, with project" }].map(({ i: Icon, t, s }, k) => (
            <div key={t} style={{ animationDelay: `${k * 1.2}s` }} className="animate-float flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl grad-bg text-white"><Icon size={20} /></span>
              <div><p className="font-display font-semibold text-white">{t}</p><p className="text-sm text-slate-400">{s}</p></div>
            </div>
          ))}
        </div>
      </div>
      <a href="#about" aria-label="Scroll down" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block">
        <span className="block h-9 w-6 rounded-full border-2 border-white/30 p-1"><span className="mouse-dot mx-auto block h-1.5 w-1 rounded-full bg-sky-300" /></span>
      </a>
    </section>
  );
}
