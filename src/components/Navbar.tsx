import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav } from "../data";
import { ThemeToggle } from "./Extras";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      let cur = "home";
      nav.forEach((n) => {
        const el = document.getElementById(n.toLowerCase());
        if (el && el.getBoundingClientRect().top < 120) cur = n.toLowerCase();
      });
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${scrolled || open ? "border-b border-line bg-ink/85 backdrop-blur-lg" : ""}`}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <a href="#home" className="font-display text-lg font-bold text-white">KK<span className="grad-text">.</span></a>
        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <li key={n}>
              <a href={`#${n.toLowerCase()}`} className={`relative block rounded-lg px-3 py-2 text-sm transition hover:text-white ${active === n.toLowerCase() ? "text-white" : "text-slate-400"}`}>{n}<span className={`absolute inset-x-3 bottom-0 h-0.5 origin-left rounded-full grad-bg shadow-[0_0_8px_rgba(37,99,235,.9)] transition-transform duration-500 ${active === n.toLowerCase() ? "scale-x-100" : "scale-x-0"}`} /></a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2"><ThemeToggle /><button className="rounded-lg p-2 text-slate-300 lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button></div>
      </nav>
      {open && (
        <ul className="border-t border-line px-5 pb-4 lg:hidden">
          {nav.map((n) => (
            <li key={n}><a href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)} className="block py-3 text-slate-300">{n}</a></li>
          ))}
        </ul>
      )}
    </header>
  );
}
