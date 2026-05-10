const profile = {
  name: "Menna Medhat",
  role: "Frontend Developer",
  tagline:
    "I design and build thoughtful web experiences — from clean interfaces to the systems that power them.",
  about: [
    "I'm a developer who enjoys turning ideas into clean, useful products. I care about details — typography, motion, the way a button feels when you click it — and the systems that make those details possible at scale.",
    "Lately I've been working on full-stack web apps, design systems, and the occasional weekend experiment. When I'm offline, you'll find me reading, sketching, or chasing good coffee.",
  ],
  email: "mnnmdht@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/MennaMedhatt" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/menna-medhat-363b8b1b7/" }
  ],
};

const projects = [
  {
    title: "Ultra Celeste",
    year: "2026",
    description:
      "A subscription offer page for the Fabulous app — built from Figma with attention to motion, type, and pixel-level polish.",
    tags: ["React", "TypeScript", "Tailwind" , "rive"],
    href: "https://start.thefabulous.co/offers/ultra-celeste/fabulous/control",
  },
  {
    title: "thefabulous.co",
    year: "2026",
    description:
      "End-to-end rebuild of Fabulous's marketing homepage — hero, features, app ecosystem, and FAQ — translating Figma into a polished, fully responsive experience.",
    tags: ["React", "TypeScript", "Tailwind", "Next.js"],
    href: "https://thefabulous.co/",
  },
  {
    title: "Calm & Clarity Kit",
    year: "2025",
    description:
      "A multi-app bundle landing page for Fabulous's Calm & Clarity Kit",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    href: "https://start.thefabulous.co/offers/platinum/lune/mini-bundle/calm-and-clarify-kit",
  },
  {
    title: "Lune Checkout Flow",
    year: "2025",
    description:
      "Built Lune's premium checkout from Figma — card and PayPal flows, reservation timer, and dynamic trial pricing, tuned for clarity at a high-stakes step.",
    tags: ["Webflow", "Jquery"],
    href: "https://www.thefabulous.co/purchase/lune/checkout",
  },
  {
    title: "Clarify — Pay What You Want",
    year: "2024",
    description:
      "A pay-what-you-want payment page for the Clarify app — built from Figma with dynamic pricing controls, designed to feel honest, simple, and friction-free.",
    tags: ["Webflow", "jQuery"],
    href: "https://www.thefabulous.co/payment/pwyw/new-pwyw-clarify-v2",
  },
];

function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="scroll-mt-24 py-24 sm:py-32">
      <div className="mb-12 flex items-end justify-between gap-6">
        <div>
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-fuchsia-300/70">
            {eyebrow}
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
        </div>
        <div className="hidden h-px flex-1 bg-gradient-to-r from-white/10 to-transparent sm:block" />
      </div>
      {children}
    </section>
  );
}

function Nav() {
  const links = [
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Contact", href: "#contact" },
  ];
  return (
    <header className="sticky top-0 z-30 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <a
          href="#top"
          className="font-semibold tracking-tight text-white transition hover:text-fuchsia-300"
        >
          {profile.name.split(" ")[0]}
          <span className="text-fuchsia-400">.</span>
        </a>
        <nav className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-1 text-sm">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-1.5 text-zinc-300 transition hover:bg-white/10 hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative pt-20 pb-24 sm:pt-32 sm:pb-32">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-gradient-to-br from-fuchsia-500/30 via-violet-500/20 to-cyan-400/20 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.06),transparent_60%)]" />
      </div>

      <div className="flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        <span className="text-sm text-zinc-400">Available for new work</span>
      </div>

      <h1 className="mt-6 text-5xl font-semibold tracking-tight text-white sm:text-7xl">
        Hi, I'm{" "}
        <span className="bg-gradient-to-r from-fuchsia-300 via-violet-300 to-cyan-300 bg-clip-text text-transparent">
          {profile.name}
        </span>
        .
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-zinc-300 sm:text-xl">
        {profile.tagline}
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-4">
        <a
          href="#work"
          className="group relative inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 transition hover:bg-zinc-100"
        >
          See recent work
          <span aria-hidden className="transition group-hover:translate-x-0.5">
            →
          </span>
        </a>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
        >
          Get in touch
        </a>
      </div>
    </section>
  );
}

function About() {
  return (
    <Section id="about" eyebrow="About" title="A little about me">
      <div className="grid gap-10 sm:grid-cols-5">
        <div className="space-y-5 text-lg leading-relaxed text-zinc-300 sm:col-span-3">
          {profile.about.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div className="sm:col-span-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-fuchsia-300/70">
              Currently
            </p>
            <p className="mt-3 text-zinc-200">
              {profile.role}, building the web one component at a time.
            </p>
            <div className="mt-6 border-t border-white/10 pt-6">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-fuchsia-300/70">
                Stack I reach for
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  "Webflow",
                  "html",
                  "React",
                  "TypeScript",
                  "Tailwind",
                  "astro.js"
                ].map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/4 px-3 py-1 text-xs text-zinc-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

function ProjectCard({ project }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noreferrer"
      className="group relative block overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-white/20 hover:bg-white/[0.05]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px -z-10 rounded-2xl bg-gradient-to-br from-fuchsia-500/0 via-violet-500/0 to-cyan-400/0 opacity-0 blur-xl transition group-hover:from-fuchsia-500/20 group-hover:via-violet-500/15 group-hover:to-cyan-400/20 group-hover:opacity-100"
      />
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs text-zinc-500">{project.year}</p>
          <h3 className="mt-1 text-xl font-semibold text-white">
            {project.title}
          </h3>
        </div>
        <span
          aria-hidden
          className="text-zinc-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
        >
          ↗
        </span>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-zinc-400">
        {project.description}
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <span
            key={t}
            className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-xs text-zinc-300"
          >
            {t}
          </span>
        ))}
      </div>
    </a>
  );
}

function FeaturedProjectCard({ project }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noreferrer"
      className="group relative block overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition hover:border-white/20 hover:bg-white/[0.05] sm:p-10"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px -z-10 rounded-3xl bg-gradient-to-br from-fuchsia-500/0 via-violet-500/0 to-cyan-400/0 opacity-0 blur-xl transition group-hover:from-fuchsia-500/25 group-hover:via-violet-500/20 group-hover:to-cyan-400/25 group-hover:opacity-100"
      />
      <div className="grid gap-6 sm:grid-cols-5 sm:items-center">
        <div className="sm:col-span-4">
          <div className="flex items-center gap-3">
            <span className="rounded-full border border-fuchsia-300/30 bg-fuchsia-300/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-fuchsia-200">
              Featured
            </span>
            <p className="text-xs text-zinc-500">{project.year}</p>
          </div>
          <h3 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {project.title}
          </h3>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            {project.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/4 px-3 py-1 text-xs text-zinc-300"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="hidden sm:col-span-1 sm:flex sm:items-center sm:justify-end">
          <span
            aria-hidden
            className="text-4xl text-zinc-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
          >
            ↗
          </span>
        </div>
      </div>
    </a>
  );
}

function Work() {
  const [featured, ...rest] = projects;
  return (
    <Section id="work" eyebrow="Recent work" title="Selected projects">
      <div className="space-y-5">
        {featured && <FeaturedProjectCard project={featured} />}
        {rest.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2">
            {rest.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let's build something">
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.05] via-white/[0.02] to-transparent p-8 sm:p-12">
        <p className="max-w-2xl text-lg leading-relaxed text-zinc-300">
          Have an idea, a role, or a question? I'd love to hear about it.
          The fastest way to reach me is email.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-6 inline-flex items-center gap-3 text-2xl font-semibold tracking-tight text-white transition hover:text-fuchsia-300 sm:text-3xl"
        >
          {profile.email}
          <span aria-hidden className="text-fuchsia-300">
            →
          </span>
        </a>
        <div className="mt-10 flex flex-wrap gap-3">
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-zinc-200 transition hover:border-white/20 hover:bg-white/[0.08]"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="flex flex-col items-start justify-between gap-3 text-sm text-zinc-500 sm:flex-row sm:items-center">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <p>Built with React + Tailwind.</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen text-zinc-100">
      <Nav />
      <main className="mx-auto max-w-5xl px-6">
        <Hero />
        <About />
        <Work />
        <Contact />
      </main>
      <div className="mx-auto max-w-5xl px-6">
        <Footer />
      </div>
    </div>
  );
}
