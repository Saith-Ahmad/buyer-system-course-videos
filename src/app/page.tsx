import {
  ArrowRight,
  BellRing,
  CircuitBoard,
  FileText,
  Home,
  ListChecks,
  Mail,
  MessageCircleQuestion,
  PlayCircle,
  RotateCw,
  User,
} from "lucide-react";
import Link from "next/link";
import { ModuleCard } from "@/components/module-card";
import { journey } from "@/lib/journey";
import { listModulesWithStats } from "@/lib/queries";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

async function safeModules() {
  try {
    return await listModulesWithStats();
  } catch {
    return [];
  }
}

export default async function LandingPage() {
  const modules = await safeModules();

  return (
    <div className="mx-auto max-w-6xl px-5">
      {/* Hero */}
      <section className="grid items-center gap-12 pb-16 pt-14 md:grid-cols-[1.1fr_1fr] md:pt-20">
        <div>
          <p className="eyebrow text-gold">The Ultimate Strategy · Student Portal</p>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] sm:text-5xl">
            Your Homebuyer System, from first hello to the keys
          </h1>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-muted">
            Short motion lessons that walk you through every stage of the process: <b className="text-fg">what</b> it is,{" "}
            <b className="text-fg">why</b> it is there, and <b className="text-fg">how</b> you, the buyer and the{" "}
            {site.name} each play their part. No technical knowledge needed.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/learn" className="btn-primary">
              <PlayCircle className="size-4" /> Start watching
            </Link>
            <Link href="/docs/buyer" className="btn-ghost">
              Read the guide
            </Link>
          </div>
          <p className="mt-4 text-sm text-muted">Free to watch. Sign in only to comment or ask a question.</p>
        </div>

        <HeroPlayer />
      </section>

      {/* Three players */}
      <section id="how" className="scroll-mt-24 py-10">
        <h2 className="text-2xl font-extrabold">Three players</h2>
        <div className="mt-5 grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
          <Player icon={<User className="size-5" />} accent="blue" title="You" text="Do the real work: calls, meetings, reviews, deals" />
          <Plus />
          <Player icon={<Home className="size-5" />} accent="amber" title="The buyer" text="Fills a few forms and always knows the next step" />
          <Plus />
          <Player icon={<CircuitBoard className="size-5" />} accent="green" title="The system" text="Sends messages, creates your tasks, runs reminders" />
        </div>
        <div className="mt-4 flex items-start gap-3 rounded-xl border border-gold-line bg-gold-bg p-4 text-[15px]">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-surface text-gold">
            <User className="size-4" />
          </span>
          <p>
            <b>Your job in the system is just two things:</b> do the work, then move the buyer&apos;s card to the next
            stage. Everything else happens by itself.
          </p>
        </div>
      </section>

      {/* How the card works */}
      <section className="py-10">
        <h2 className="text-2xl font-extrabold">How the card works</h2>
        <p className="mt-1 max-w-2xl text-muted">
          Each buyer is one card on the pipeline. Moving the card is what tells the system what to do.
        </p>
        <div className="card mt-5 p-6">
          <div className="grid items-center gap-6 md:grid-cols-[1fr_auto_1.1fr]">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-line bg-surface-2 p-4 text-center">
                <p className="text-sm font-semibold text-muted">Stage A</p>
                <div className="mt-3 h-12 rounded-lg border-2 border-dashed border-[var(--blue-fg)]/60" />
              </div>
              <div className="rounded-xl border border-line bg-surface-2 p-4 text-center">
                <p className="text-sm font-semibold text-muted">Stage B</p>
                <div className="mt-3 flex h-12 items-center gap-2 rounded-lg border-2 border-[var(--blue-fg)] bg-surface px-2 text-left">
                  <span className="grid size-6 place-items-center rounded-full bg-[var(--blue-bg)] text-[10px] font-bold text-[var(--blue-fg)]">
                    JD
                  </span>
                  <span className="text-xs leading-tight">
                    <b>Jane Doe</b>
                    <br />
                    <span className="text-muted">Homebuyer</span>
                  </span>
                </div>
              </div>
            </div>
            <div className="hidden flex-col items-center text-xs text-muted md:flex">
              20 s later
              <ArrowRight className="size-6" />
            </div>
            <ul className="grid gap-2.5 text-sm font-semibold">
              <li className="accent-amber flex items-center gap-2 rounded-lg bg-a-bg px-4 py-3">
                <Mail className="size-4 text-a" /> The buyer gets the right message
              </li>
              <li className="accent-green flex items-center gap-2 rounded-lg bg-a-bg px-4 py-3">
                <ListChecks className="size-4 text-a" /> You get a task with clear steps
              </li>
              <li className="accent-blue flex items-center gap-2 rounded-lg bg-a-bg px-4 py-3">
                <RotateCw className="size-4 text-a" /> Old reminders stop, new ones start
              </li>
            </ul>
          </div>
          <p className="mt-5 flex items-center gap-2 rounded-lg border border-gold-line bg-gold-bg px-4 py-2.5 text-sm">
            <BellRing className="size-4 text-gold" />
            Moved a card by mistake? Move it back within <b>20 seconds</b> and nothing is sent.
          </p>
        </div>
      </section>

      {/* Journey */}
      <section className="py-10">
        <h2 className="text-2xl font-extrabold">The whole journey: 20 stages</h2>
        <p className="mt-1 max-w-2xl text-muted">
          This is the usual road. Every group below has its own module of lessons.
        </p>
        <div className="card mt-5 divide-y divide-line px-5">
          {journey.map((g) => (
            <div key={g.title} className={cn(`accent-${g.accent}`, "grid gap-3 py-4 md:grid-cols-[200px_1fr] md:items-center")}>
              <div>
                <p className="text-sm font-bold text-a">{g.title}</p>
                <p className="text-xs text-muted">{g.range}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {g.stages.map(([n, label], i) => (
                  <span key={label} className="flex items-center gap-2">
                    <span className="pill">
                      <span className="grid size-5 place-items-center rounded-full bg-a text-[10px] font-bold text-surface">
                        {n ?? "·"}
                      </span>
                      {label}
                    </span>
                    {i < g.stages.length - 1 && g.title !== "Side exits" && <ArrowRight className="size-3.5 text-muted" />}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modules */}
      <section className="py-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold">Lesson modules</h2>
            <p className="mt-1 text-muted">Watch them in order the first time, then come back to any stage when you need it.</p>
          </div>
          <Link href="/learn" className="btn-ghost">
            All lessons <ArrowRight className="size-4" />
          </Link>
        </div>
        {modules.length > 0 ? (
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map((m, i) => (
              <ModuleCard key={m.id} href={`/learn/${m.slug}`} index={i} {...m} />
            ))}
          </div>
        ) : (
          <div className="card mt-5 p-8 text-center text-muted">Lessons are being recorded. Check back soon.</div>
        )}
      </section>

      {/* Features */}
      <section className="py-10">
        <div className="grid gap-3 md:grid-cols-3">
          <Feature icon={<PlayCircle className="size-5" />} accent="blue" title="Watch for free" text="Every lesson is open. No account needed to learn the system." />
          <Feature icon={<MessageCircleQuestion className="size-5" />} accent="violet" title="Ask under any lesson" text="Sign in to comment or ask a question. Answers stay for the next student." />
          <Feature icon={<FileText className="size-5" />} accent="green" title="Read the written guide" text="Every stage, form and payment, laid out step by step." href="/docs/buyer" />
        </div>
      </section>

      {/* CTA */}
      <section className="py-10">
        <div className="rounded-2xl bg-ink px-8 py-12 text-center text-ink-fg">
          <h2 className="text-3xl font-extrabold">Ready to learn the system?</h2>
          <p className="mx-auto mt-3 max-w-xl opacity-75">Start with Module 1 and you will know exactly what to do at every stage.</p>
          <Link href="/learn" className="btn mt-7 bg-ink-fg text-ink hover:opacity-90">
            Start with Module 1 <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

function HeroPlayer() {
  return (
    <div className="card relative overflow-hidden p-3 shadow-[0_30px_60px_-30px_rgba(28,35,51,0.35)]">
      <div className="relative aspect-video overflow-hidden rounded-xl bg-gradient-to-br from-[var(--blue-bg)] via-[var(--violet-bg)] to-[var(--green-bg)]">
        <div className="absolute left-5 top-5 flex gap-2">
          <span className="accent-blue pill"><span className="size-1.5 rounded-full bg-a" />New Lead</span>
          <span className="accent-violet pill">Consultation</span>
        </div>
        <div className="absolute bottom-16 right-5 flex gap-2">
          <span className="accent-green pill">Step 1 of Approval</span>
          <span className="accent-teal pill">Keys</span>
        </div>
        <div className="absolute inset-0 grid place-items-center">
          <span className="grid size-16 place-items-center rounded-full bg-surface shadow-lg">
            <PlayCircle className="size-8 text-fg" />
          </span>
        </div>
        <div className="absolute inset-x-4 bottom-4">
          <div className="h-1.5 overflow-hidden rounded-full bg-surface/70">
            <div className="h-full w-2/5 rounded-full bg-ink" />
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between px-2 pb-1 pt-3">
        <div>
          <p className="eyebrow text-[var(--blue-fg)]">Module 1 · Getting in touch</p>
          <p className="font-display font-bold">How a new lead lands on your pipeline</p>
        </div>
        <span className="text-xs font-medium text-muted">4:12</span>
      </div>
    </div>
  );
}

function Player({ icon, accent, title, text }: { icon: React.ReactNode; accent: string; title: string; text: string }) {
  return (
    <div className={cn(`accent-${accent}`, "card flex flex-col items-center p-6 text-center")}>
      <span className="grid size-11 place-items-center rounded-full bg-a-bg text-a">{icon}</span>
      <h3 className="mt-3 font-extrabold">{title}</h3>
      <p className="mt-1 text-sm text-muted">{text}</p>
    </div>
  );
}

function Plus() {
  return <span className="hidden self-center text-xl text-muted/60 md:block">+</span>;
}

function Feature({ icon, accent, title, text, href }: { icon: React.ReactNode; accent: string; title: string; text: string; href?: string }) {
  const inner = (
    <>
      <span className="grid size-10 place-items-center rounded-lg bg-a-bg text-a">{icon}</span>
      <h3 className="mt-3 font-extrabold">{title}</h3>
      <p className="mt-1 text-sm text-muted">{text}</p>
    </>
  );
  const cls = cn(`accent-${accent}`, "card block p-5");
  return href ? (
    <Link href={href} className={cn(cls, "transition hover:border-a-line")}>
      {inner}
    </Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}
