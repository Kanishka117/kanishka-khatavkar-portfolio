import { useEffect, useRef, useState } from "react";
import { ArrowUp, Moon, Sun } from "lucide-react";
import { certifications, experience, projects, skills } from "../data";

export function ParticleNetwork() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, ctx = c.getContext("2d")!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let w = 0, h = 0, raf = 0, ps: { x: number; y: number; vx: number; vy: number }[] = [];
    const mouse = { x: -999, y: -999 };
    const init = () => {
      const r = c.parentElement!.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height; c.width = w * d; c.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      ps = Array.from({ length: Math.min(70, Math.floor(w / 18)) }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4 }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, 6.3); ctx.fillStyle = "rgba(125,211,252,.8)"; ctx.fill();
      }
      for (let i = 0; i < ps.length; i++) {
        for (let j = i + 1; j < ps.length; j++) {
          const d = Math.hypot(ps[i].x - ps[j].x, ps[i].y - ps[j].y);
          if (d < 130) { ctx.strokeStyle = `rgba(56,189,248,${(1 - d / 130) * .35})`; ctx.beginPath(); ctx.moveTo(ps[i].x, ps[i].y); ctx.lineTo(ps[j].x, ps[j].y); ctx.stroke(); }
        }
        const m = Math.hypot(ps[i].x - mouse.x, ps[i].y - mouse.y);
        if (m < 170) { ctx.strokeStyle = `rgba(34,211,238,${(1 - m / 170) * .6})`; ctx.beginPath(); ctx.moveTo(ps[i].x, ps[i].y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
      }
      raf = requestAnimationFrame(draw);
    };
    const mv = (e: MouseEvent) => { const r = c.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    init(); draw();
    window.addEventListener("resize", init); window.addEventListener("mousemove", mv);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", init); window.removeEventListener("mousemove", mv); };
  }, []);
  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full opacity-70" />;
}

export function Marquee() {
  const items = Array.from(new Set(skills.flatMap((g) => g.items)));
  const row = [...items, ...items];
  return (
    <div className="marquee-mask border-y border-white/5 bg-white/[0.02] py-5">
      <div className="marquee-track gap-4">
        {row.map((t, i) => (
          <span key={i} className="mx-2 inline-flex shrink-0 items-center gap-3 font-display text-lg font-semibold text-slate-400 transition hover:text-white">
            <span className="h-1.5 w-1.5 rounded-full grad-bg" />{t}
          </span>
        ))}
      </div>
    </div>
  );
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => { const p = Math.min((t - t0) / 1600, 1); setV(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{v}{suffix}</span>;
}

export function Stats() {
  const data = [
    { n: 7, s: "+", l: "Months Experience" },
    { n: projects.length, s: "", l: "Projects Built" },
    { n: experience.length, s: "", l: "Roles & Internships" },
    { n: certifications.length, s: "", l: "Certifications" },
  ];
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-5 pt-16 sm:px-8 md:grid-cols-4">
      {data.map((d) => (
        <div key={d.l} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center backdrop-blur-xl">
          <p className="font-display text-4xl font-extrabold grad-text sm:text-5xl"><Counter to={d.n} suffix={d.s} /></p>
          <p className="mt-2 text-sm text-slate-400">{d.l}</p>
        </div>
      ))}
    </div>
  );
}

export function Loader() {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const a = setTimeout(() => setPhase(1), 1500), b = setTimeout(() => setPhase(2), 2200);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);
  if (phase === 2) return null;
  return (
    <div className={`fixed inset-0 z-[100] grid place-items-center bg-ink transition-opacity duration-700 ${phase === 1 ? "opacity-0" : "opacity-100"}`}>
      <div className="text-center">
        <p className="loader-logo font-display text-6xl font-extrabold text-white">KK<span className="grad-text">.</span></p>
        <div className="mx-auto mt-6 h-[3px] w-40 overflow-hidden rounded-full bg-white/10"><div className="loader-bar h-full grad-bg" /></div>
      </div>
    </div>
  );
}

export function CursorRing() {
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const el = ring.current!;
    let x = -100, y = -100, tx = -100, ty = -100, raf = 0, big = false;
    const mv = (e: MouseEvent) => {
      tx = e.clientX; ty = e.clientY; el.style.opacity = "1";
      big = !!(e.target as HTMLElement).closest("a, button, [role=button]");
    };
    const out = () => { el.style.opacity = "0"; };
    const loop = () => {
      x += (tx - x) * .2; y += (ty - y) * .2;
      el.style.transform = `translate(${x - 14}px, ${y - 14}px) scale(${big ? 1.7 : 1})`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", mv); document.addEventListener("mouseleave", out); loop();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("mousemove", mv); document.removeEventListener("mouseleave", out); };
  }, []);
  return <div ref={ring} className="pointer-events-none fixed left-0 top-0 z-[90] hidden h-7 w-7 rounded-full border-2 border-sky-400/80 opacity-0 transition-[opacity,background-color] duration-200 md:block" />;
}

export function TimelineLine() {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const f = () => {
      const r = ref.current!.parentElement!.getBoundingClientRect();
      setP(Math.min(Math.max((innerHeight * 0.65 - r.top) / r.height, 0), 1));
    };
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <div ref={ref} className="absolute bottom-0 left-0 top-0 w-px bg-line">
      <div className="w-full bg-gradient-to-b from-sky-400 to-cyan-300 shadow-[0_0_10px_rgba(56,189,248,.8)]" style={{ height: `${p * 100}%` }} />
    </div>
  );
}

export function ThemeToggle() {
  const [light, setLight] = useState(() => { try { return localStorage.getItem("theme") === "light"; } catch { return false; } });
  useEffect(() => {
    document.documentElement.classList.toggle("light", light);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", light ? "#f5f9ff" : "#070b1a");
    try { localStorage.setItem("theme", light ? "light" : "dark"); } catch { /* storage unavailable */ }
  }, [light]);
  return (
    <button onClick={() => setLight(!light)} aria-label={light ? "Switch to dark mode" : "Switch to light mode"} className="group relative grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-sky-400/60 hover:text-white">
      <Sun size={18} className={`absolute transition duration-500 ${light ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"}`} />
      <Moon size={18} className={`absolute transition duration-500 ${light ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"}`} />
    </button>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => setShow(window.scrollY > 600);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top" className={`fixed bottom-6 right-6 z-50 grid h-12 w-12 place-items-center rounded-full text-white shadow-lg shadow-blue-900/50 grad-bg transition duration-500 hover:-translate-y-1 hover:brightness-110 ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}>
      <ArrowUp size={20} />
    </button>
  );
}
