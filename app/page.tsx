import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import type { ReactNode } from "react";
import EmailButton from "./EmailButton";
import {
  experience,
  featured,
  profile,
  projects,
  scrapsScreens,
  scrapsVideo,
  skills,
  type Project,
} from "./content";

const hasScreenshot = (file: string) => fs.existsSync(path.join(process.cwd(), "public", "scraps", file));

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-5 sm:px-8">
      <Nav />
      <Hero />

      <Section id="work" label="Projects">
        <div className="grid gap-5">
          <Featured />
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </Section>

      <Section id="experience" label="Experience">
        <ol className="divide-y divide-stone-800 border-y border-stone-800">
          {experience.map((job) => (
            <li key={job.org} className="grid gap-2 py-6 sm:grid-cols-[180px_1fr] sm:gap-8">
              <p className="text-sm text-stone-400 tabular-nums">{job.period}</p>
              <div>
                <h3 className="font-medium">
                  {job.role} <span className="text-stone-400">· {job.org}</span>
                </h3>
                <p className="mt-0.5 text-sm text-stone-400">{job.place}</p>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-stone-300">{job.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="skills" label="Skills">
        <dl className="grid gap-6 sm:grid-cols-2">
          {skills.map(({ group, items }) => (
            <div key={group}>
              <dt className="text-xs font-medium uppercase tracking-[0.14em] text-stone-500">{group}</dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {items.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Footer />
    </main>
  );
}

function Nav() {
  return (
    <nav className="flex items-center justify-between py-6 text-sm">
      <a href="#" className="font-display text-lg font-semibold tracking-tight">
        {profile.name}
      </a>
      <div className="hidden gap-6 text-stone-400 sm:flex">
        <a href="#work" className="hover:text-stone-50">Work</a>
        <a href="#experience" className="hover:text-stone-50">Experience</a>
        <a href="#contact" className="hover:text-stone-50">Contact</a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <header className="pb-16 pt-14 sm:pb-24 sm:pt-24">
      <p className="text-sm text-stone-400">
        {profile.role} · {profile.location}
      </p>
      <h1 className="mt-4 max-w-3xl font-display text-4xl font-medium leading-[1.1] tracking-tight sm:text-6xl">
        Hi, I’m {profile.name.split(" ")[0]}. {profile.headline}
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-400">{profile.intro}</p>
      <p className="mt-3 text-sm text-stone-400">{profile.education}</p>
      <ContactLinks className="mt-8" />
    </header>
  );
}

function ContactLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {profile.resume && (
        <ButtonLink href={profile.resume} primary>
          Resume
        </ButtonLink>
      )}
      <EmailButton email={profile.email} className={buttonClass(!profile.resume)} />
      <ButtonLink href={profile.github}>GitHub</ButtonLink>
      <ButtonLink href={profile.linkedin}>LinkedIn</ButtonLink>
    </div>
  );
}

function Featured() {
  return (
    <article className="overflow-hidden rounded-[28px] border border-stone-800 bg-stone-900">
      <div className="p-6 sm:p-10">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="flex items-center gap-3">
            <h3 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{featured.name}</h3>
            <span className="rounded-full border border-stone-600 px-2.5 py-0.5 text-xs font-medium text-stone-300">
              Featured
            </span>
          </div>
          <p className="text-sm text-stone-400">{featured.period} · Web + iOS</p>
        </div>
        <p className="mt-3 max-w-2xl text-lg text-stone-400">{featured.tagline}</p>
        <Stack items={featured.stack} className="mt-5" />
        <Links links={[...featured.links, ...(scrapsVideo ? [{ label: "Watch demo", href: scrapsVideo }] : [])]} />
      </div>

      <div className="flex gap-4 overflow-x-auto border-y border-stone-800 bg-stone-950 px-6 py-8 sm:px-10">
        {scrapsScreens.map(({ file, caption }) => (
          <figure key={file} className="w-[180px] shrink-0 sm:w-[200px]">
            <div className="relative aspect-[9/19.5] overflow-hidden rounded-[26px] border border-stone-700 bg-stone-800 shadow-lg shadow-black/40">
              {hasScreenshot(file) ? (
                <Image src={`/scraps/${file}`} alt={caption} fill sizes="200px" className="object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center p-4 text-center text-xs text-stone-400">
                  Screenshot coming soon
                </div>
              )}
            </div>
            <figcaption className="mt-3 text-center text-xs text-stone-400">{caption}</figcaption>
          </figure>
        ))}
      </div>

      <div className="p-6 sm:p-10">
        <p className="max-w-3xl text-[15px] leading-relaxed text-stone-300">{featured.summary}</p>
        <h4 className="mt-10 text-xs font-medium uppercase tracking-[0.14em] text-stone-500">How it works</h4>
        <div className="mt-5 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {featured.highlights.map(({ title, body }) => (
            <div key={title}>
              <h5 className="font-medium">{title}</h5>
              <p className="mt-2 text-[15px] leading-relaxed text-stone-400">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="rounded-[28px] border border-stone-800 bg-stone-900 p-6 sm:p-10">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{project.name}</h3>
        <p className="text-sm text-stone-400">{project.period}</p>
      </div>
      <p className="mt-2 text-stone-400">{project.tagline}</p>
      <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-stone-300">{project.summary}</p>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {project.highlights.map(({ title, body }) => (
          <div key={title}>
            <h4 className="font-medium">{title}</h4>
            <p className="mt-2 text-[15px] leading-relaxed text-stone-400">{body}</p>
          </div>
        ))}
      </div>
      <Stack items={project.stack} className="mt-6" />
      <Links links={project.links} />
    </article>
  );
}

function Footer() {
  return (
    <footer id="contact" className="mt-24 border-t border-stone-800 py-16 sm:py-20">
      <h2 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">Contact Me.</h2>
      <p className="mt-3 max-w-xl text-stone-400">
        I’m looking for software engineering roles. Email is the best way to reach me.
      </p>
      <ContactLinks className="mt-8" />
      <p className="mt-16 text-xs text-stone-500">
        © 2026 {profile.name}. Built with Next.js.
      </p>
    </footer>
  );
}

function Section({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-8 py-10 sm:py-14">
      <h2 className="mb-8 font-sans text-2xl font-semibold tracking-tight text-stone-400 sm:text-3xl">{label}</h2>
      {children}
    </section>
  );
}

function Stack({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((item) => (
        <li key={item}>
          <Tag>{item}</Tag>
        </li>
      ))}
    </ul>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-full border border-stone-800 bg-stone-800/60 px-3 py-1 text-xs text-stone-400">
      {children}
    </span>
  );
}

function Links({ links }: { links: { label: string; href: string }[] }) {
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {links.map(({ label, href }, i) => (
        <ButtonLink key={href} href={href} primary={i === 0}>
          {label} ↗
        </ButtonLink>
      ))}
    </div>
  );
}

function buttonClass(primary?: boolean) {
  return `inline-flex min-h-11 items-center rounded-full px-5 text-sm font-medium transition ${
    primary
      ? "bg-stone-50 text-stone-950 hover:bg-stone-300"
      : "border border-stone-700 bg-stone-900 text-stone-100 hover:border-stone-400"
  }`;
}

function ButtonLink({ href, primary, children }: { href: string; primary?: boolean; children: ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={buttonClass(primary)}
    >
      {children}
    </a>
  );
}
