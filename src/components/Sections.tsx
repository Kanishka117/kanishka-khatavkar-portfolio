import { useState, type FormEvent } from "react";
import { Award, ExternalLink, Github, Linkedin, Mail, MapPin, Send } from "lucide-react";
import { certifications, profile } from "../data";
import { Card, Reveal, Section } from "./ui";

export function Certifications() {
  return (
    <Section id="certifications" title="Certifications">
      <div className="grid gap-6 md:grid-cols-2">
        {certifications.map((c) => (
          <Reveal key={c.title}>
            <Card className="flex gap-5">
              <Award className="mt-1 shrink-0 text-cyan-400" size={32} />
              <div>
                <h3 className="font-display text-lg font-semibold text-white">{c.title}</h3>
                <p className="mt-1 text-slate-400">{c.issuer}</p>
                <p className="mt-1 text-sm text-sky-300">{c.date}</p>
                {c.link && <a href={c.link} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm text-sky-300 hover:text-white">View certificate <ExternalLink size={13} /></a>}
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

const field = "w-full rounded-xl border border-line bg-ink/60 px-4 py-3 text-white placeholder:text-slate-600 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30";

export function Contact() {
  const [sent, setSent] = useState(false);
  // No backend: the form opens the visitor's email app addressed to profile.email.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = `Name: ${d.get("name")}\nEmail: ${d.get("email")}\n\n${d.get("message")}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(String(d.get("subject")))}&body=${encodeURIComponent(body)}`;
    setSent(true);
    e.currentTarget.reset();
  };
  const links = [
    { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    { icon: Linkedin, label: "LinkedIn", href: profile.linkedin },
    { icon: Github, label: "GitHub", href: profile.github },
  ];
  return (
    <Section id="contact" title="Contact Me" subtitle="Have an opportunity or a question? Send me a message.">
      <div className="grid gap-8 md:grid-cols-[1fr_1.4fr]">
        <Reveal className="space-y-4">
          {links.map(({ icon: Icon, label, href }) => (
            <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="flex items-center gap-4 rounded-2xl border border-line bg-panel/70 p-4 transition hover:border-sky-500/60 hover:text-white">
              <span className="grid h-11 w-11 place-items-center rounded-xl grad-bg text-white"><Icon size={20} /></span>
              <span className="break-all">{label}</span>
            </a>
          ))}
          <p className="flex items-center gap-2 px-1 text-sm text-slate-500"><MapPin size={15} /> {profile.location}</p>
        </Reveal>
        <Reveal>
          <form onSubmit={submit} className="space-y-4 rounded-2xl border border-line bg-panel/70 p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">Name<input name="name" required className={`${field} mt-1.5`} placeholder="Your name" /></label>
              <label className="block text-sm">Email<input name="email" type="email" required className={`${field} mt-1.5`} placeholder="you@example.com" /></label>
            </div>
            <label className="block text-sm">Subject<input name="subject" required className={`${field} mt-1.5`} placeholder="What is this about?" /></label>
            <label className="block text-sm">Message<textarea name="message" required rows={5} className={`${field} mt-1.5 resize-none`} placeholder="Write your message" /></label>
            <button type="submit" className="inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold text-white grad-bg transition hover:scale-[1.03] hover:brightness-110"><Send size={17} /> Send Message</button>
            {sent && <p className="text-sm text-emerald-400" role="status">Email app opened. Please review and send your message.</p>}
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
