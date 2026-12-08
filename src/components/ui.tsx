import { useEffect, useRef, useState, type ReactNode } from "react";

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

export function Section({ id, title, subtitle, children }: { id: string; title: string; subtitle?: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-10 sm:px-8 md:py-14">
      <Reveal>
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">{title.split(" ").map((w, i) => (<span key={i} className="mr-[.25em] inline-block overflow-hidden align-bottom"><span className="word inline-block" style={{ animationDelay: `${i * 0.08}s` }}>{w}</span></span>))}</h2>
        <div className="mt-3 bar h-1 rounded-full grad-bg" />
        {subtitle && <p className="mt-4 max-w-xl text-slate-400">{subtitle}</p>}
      </Reveal>
      <div className="mt-7">{children}</div>
    </section>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`); e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`); e.currentTarget.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 7}deg`); e.currentTarget.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - 0.5) * 7}deg`); }} onMouseLeave={(e) => { e.currentTarget.style.setProperty("--rx", "0deg"); e.currentTarget.style.setProperty("--ry", "0deg"); }} className={`spot tilt rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,.06)] backdrop-blur-xl transition duration-200 hover:border-blue-500/50 hover:shadow-[0_12px_40px_-14px_rgba(37,99,235,.55)] ${className}`}>
      {children}
    </div>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="tag rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-200 transition duration-200 hover:scale-105 hover:border-sky-400/70 hover:bg-sky-500/25">{children}</span>;
}

export function ScrollProgress() {
  const [w, setW] = useState(0);
  useEffect(() => {
    const f = () => { const h = document.documentElement; setW((h.scrollTop / (h.scrollHeight - h.clientHeight || 1)) * 100); };
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return <div className="fixed left-0 top-0 z-[60] h-[3px] grad-bg shadow-[0_0_12px_rgba(37,99,235,.9)]" style={{ width: `${w}%` }} />;
}

export function Typewriter({ words }: { words: string[] }) {
  const [i, setI] = useState(0), [n, setN] = useState(0), [del, setDel] = useState(false);
  useEffect(() => {
    const w = words[i];
    const t = setTimeout(() => {
      if (!del && n < w.length) setN(n + 1);
      else if (!del) setDel(true);
      else if (n > 0) setN(n - 1);
      else { setDel(false); setI((i + 1) % words.length); }
    }, !del && n === w.length ? 1600 : del ? 35 : 75);
    return () => clearTimeout(t);
  }, [n, del, i, words]);
  return <span>{words[i].slice(0, n)}<span className="caret" /></span>;
}
