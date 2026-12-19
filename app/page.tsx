"use client";

import Navbar from "../components/Navbar";
import CommandPalette from "../components/CommandPalette";
import Hero from "../components/Hero";
import Section, { Reveal } from "../components/Section";
import MemeSticker from "../components/MemeSticker";
import Timeline from "../components/Timeline";
import ProjectCard from "../components/ProjectCard";
import ChaiCup from "../components/ChaiCup";
import ArcheryTarget from "../components/ArcheryTarget";
import MemeTicker from "../components/MemeTicker";
import { about, achievements, archery, profile, projects, skills } from "../content/profile";
import { memes } from "../content/memes";

const skillTone = ["bg-blue-tint text-blue", "bg-magenta-tint text-magenta", "bg-yellow-tint text-ink"];

export default function Home() {
  return (
    <>
      <Navbar />
      <CommandPalette />
      <main>
        <Hero />
        <MemeTicker />

        {/* ABOUT */}
        <Section id="about" index="01" kicker="about" title={<>Curious by default. <span className="text-magenta">Builder</span> by habit.</>} aside={<MemeSticker top={memes.about.top} bottom={memes.about.bottom} rotate={3} />}>
          <div className="grid gap-8 md:grid-cols-[1.4fr_1fr]">
            <Reveal className="space-y-5 text-lg leading-relaxed text-muted">
              {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </Reveal>
            <Reveal delay={0.1} className="card h-fit overflow-hidden">
              <div className="border-b-2 border-ink bg-blue-tint px-4 py-2 font-mono text-xs font-bold text-blue">ishant.config.json</div>
              <pre className="overflow-x-auto p-4 font-mono text-sm leading-7">
                <span className="text-muted">{"{"}</span>
                {about.facts.map((f, i) => (
                  <span key={f.k} className="block pl-4">
                    <span className="text-magenta">&quot;{f.k}&quot;</span>: <span className="text-blue">&quot;{f.v}&quot;</span>{i < about.facts.length - 1 && ","}
                  </span>
                ))}
                <span className="text-muted">{"}"}</span>
              </pre>
            </Reveal>
          </div>
        </Section>

        {/* EXPERIENCE */}
        <Section id="experience" index="02" kicker="experience" title={<>Services I&apos;ve <span className="text-blue">deployed</span> to.</>} aside={<MemeSticker top={memes.experience.top} bottom={memes.experience.bottom} rotate={-2} />}>
          <Timeline />
        </Section>

        {/* PROJECTS */}
        <Section id="projects" index="03" kicker="projects" title={<>Systems I&apos;ve <span className="text-magenta">built</span>.</>} aside={<MemeSticker top={memes.projects.top} bottom={memes.projects.bottom} rotate={2} />}>
          <div className="space-y-6">
            {projects.map((p, i) => <ProjectCard key={p.name} p={p} index={i} defaultOpen={i === 0} />)}
          </div>
        </Section>
        <MemeTicker reverse tone="blue" />

        {/* SKILLS */}
        <Section id="skills" index="04" kicker="stack" title={<>The <span className="text-blue">stack</span>.</>} aside={<MemeSticker top={memes.skills.top} bottom={memes.skills.bottom} rotate={-3} />}>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((g, i) => (
              <Reveal key={g.group} delay={i * 0.05} className="card card-hover p-5">
                <p className={`label mb-4 inline-block rounded border-2 border-ink px-2 py-1 ${skillTone[i % 3]}`}>{g.group}</p>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((s) => <span key={s} className="chip bg-bg">{s}</span>)}
                </div>
                <p className="mt-4 border-t-2 border-dashed border-ink pt-3 font-mono text-xs text-muted">😹 {g.meme}</p>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ACHIEVEMENTS */}
        <Section id="achievements" index="05" kicker="wins & leadership" title={<>Logs from the <span className="text-magenta">highlight reel</span>.</>} aside={<MemeSticker top={memes.achievements.top} bottom={memes.achievements.bottom} rotate={2} />}>
          <div className="grid gap-5 md:grid-cols-2">
            {achievements.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.06} className="card card-hover flex gap-4 p-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg border-2 border-ink bg-yellow-tint text-2xl">{a.icon}</span>
                <div>
                  <p className="font-mono text-xs text-muted">{a.period}</p>
                  <h3 className="text-lg font-bold leading-snug">{a.title}</h3>
                  <p className="mt-1 text-muted">{a.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ARCHERY */}
        <Section id="archery" index="06" kicker="archery" title={<>Off-screen, I <span className="text-magenta">shoot arrows</span> 🏹</>} aside={<MemeSticker top={memes.archery.top} bottom={memes.archery.bottom} rotate={-2} />}>
          <div className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
            <Reveal className="card mx-auto p-4 sm:p-6">
              <ArcheryTarget />
            </Reveal>
            <div>
              <Reveal>
                <p className="text-2xl font-bold leading-snug sm:text-3xl">{archery.headline}</p>
                <p className="mt-4 text-lg leading-relaxed text-muted">{archery.story}</p>
              </Reveal>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {archery.stats.map((st, i) => (
                  <Reveal key={st.label} delay={i * 0.06} className={`card p-3 text-center ${["bg-yellow-tint text-ink", "bg-blue-tint text-ink", "bg-magenta-tint text-ink", "bg-card"][i]}`}>
                    <p className="text-2xl font-bold">{st.value}</p>
                    <p className="mt-1 font-mono text-[11px] leading-tight opacity-90">{st.label}</p>
                  </Reveal>
                ))}
              </div>
              <Reveal delay={0.15} className="card mt-6 overflow-hidden">
                <div className="border-b-2 border-ink bg-bg px-4 py-2 font-mono text-xs font-bold text-muted">archery.lessons → engineering</div>
                <ul className="divide-y divide-dashed divide-muted p-2">
                  {archery.lessons.map((l) => (
                    <li key={l.k} className="flex gap-3 px-2 py-2 font-mono text-sm">
                      <span className="w-16 shrink-0 font-bold text-magenta">{l.k}</span>
                      <span className="text-muted">{l.v}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </Section>
        <MemeTicker tone="magenta" />

        {/* COMMUNITY */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="card relative overflow-hidden bg-magenta-tint p-7 text-ink sm:p-10">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border-2 border-ink bg-yellow-tint" aria-hidden />
            <div className="relative grid items-center gap-6 md:grid-cols-[1fr_auto]">
              <div>
                <p className="label mb-3 text-magenta">new: community.launch()</p>
                <h2 className="text-3xl font-bold leading-tight sm:text-4xl">Building a community of curious people on Instagram.</h2>
                <p className="mt-3 max-w-xl text-muted">Startups, systems, ideas and the occasional meme. Come say hi — I reply to every DM.</p>
                <a href={profile.socials.instagram} target="_blank" rel="noopener noreferrer" className="btn mt-6 bg-yellow-tint text-ink">
                  Follow {profile.socials.instagramHandle} ↗
                </a>
              </div>
              <MemeSticker top={memes.community.top} bottom={memes.community.bottom} rotate={4} />
            </div>
          </Reveal>
        </section>

        {/* CHAI */}
        <Section id="chai" index="07" kicker="contact" title={<>Let&apos;s talk over <span className="text-blue">chai</span> ☕</>} aside={<MemeSticker top={memes.chai.top} bottom={memes.chai.bottom} rotate={-3} />}>
          <ChaiCup />
        </Section>
      </main>

      <footer className="mt-10 border-t-2 border-ink bg-card">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 font-mono text-xs text-muted sm:flex-row sm:px-6">
          <span>© {new Date().getFullYear()} {profile.name} · built with Next.js, caffeine &amp; chai</span>
          <span>psst… press <kbd className="chip !py-0">Ctrl/⌘ K</kbd></span>
        </div>
      </footer>
    </>
  );
}
