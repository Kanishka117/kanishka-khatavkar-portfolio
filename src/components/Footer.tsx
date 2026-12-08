import { Github, Linkedin, Mail } from "lucide-react";
import { nav, profile } from "../data";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-10 sm:px-8 md:flex-row md:justify-between">
        <div className="text-center md:text-left">
          <p className="font-display font-semibold text-white">{profile.name}</p>
          <p className="text-sm text-slate-500">© {new Date().getFullYear()} All rights reserved.</p>
        </div>
        <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
          {nav.map((n) => <li key={n}><a href={`#${n.toLowerCase()}`} className="text-slate-400 hover:text-white">{n}</a></li>)}
        </ul>
        <div className="flex gap-3 text-slate-400">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-white"><Github size={20} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-white"><Linkedin size={20} /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:text-white"><Mail size={20} /></a>
        </div>
      </div>
    </footer>
  );
}
