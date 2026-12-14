import {
  ArrowRight,
  BellRing,
  BookOpen,
  Calendar,
  CheckCircle2,
  CircuitBoard,
  Contact,
  FileText,
  Globe,
  Home,
  ListChecks,
  Mail,
  MessageCircleQuestion,
  MessageSquare,
  Phone,
  PlayCircle,
  Rocket,
  RotateCw,
  Settings,
  User,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { ModuleCard } from "@/components/module-card";
import { journey } from "@/lib/journey";
import { posterSrc } from "@/lib/media";
import { getFirstVideo, listModulesWithStats } from "@/lib/queries";
import { cn, formatDuration, formatTotal } from "@/lib/utils";

export const dynamic = "force-dynamic";

async function safeModules() {
  try {
    return await listModulesWithStats();
  } catch {
    return [];
  }
}

async function safeFirstVideo() {
  try {
    return (await getFirstVideo()) ?? undefined;
  } catch {
    return undefined;
  }
}

export default async function LandingPage() {
  const [modules, firstVideo] = await Promise.all([safeModules(), safeFirstVideo()]);

  return (
    <div className="mx-auto max-w-6xl px-5">
      {/* Hero */}
      <section className="grid items-center gap-12 pb-16 pt-14 md:grid-cols-[1.1fr_1fr] md:pt-20">
        <div>
          <p className="eyebrow text-gold">The Ultimate Strategy · Student Portal</p>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] sm:text-5xl">
            Learn Vision Control, the system that runs your homebuyer business
          </h1>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-muted">
            Short video lessons that take you from your first login to a live system.{" "}
            <b className="text-fg">Set up your account</b>, make the website your own, and learn what to do every day.
            No technical knowledge needed.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {firstVideo ? (
              <Link href={`/learn/${firstVideo.module.slug}/${firstVideo.slug}`} className="btn-primary">
                <PlayCircle className="size-4" /> Start with Module 1
              </Link>
            ) : (
              <Link href="/learn" className="btn-primary">
                <PlayCircle className="size-4" /> Start with Module 1
              </Link>
            )}
            <Link href="/learn" className="btn-ghost">
              Browse all lessons
            </Link>
          </div>
          <p className="mt-4 text-sm text-muted">Free to watch. Sign in only to comment or ask a question.</p>
        </div>

        <HeroPlayer video={firstVideo} />
      </section>

      {/* What is Vision Control? */}
      <section className="py-10">
        <h2 className="text-2xl font-extrabold">What is Vision Control?</h2>
        <p className="mt-2 max-w-3xl text-muted">
          Vision Control is your all-in-one business system. Your contacts, messages, calendar, website, funnels and
          follow-ups all live in one place, under your own brand. It&apos;s set up for you with everything a homebuyer
          business needs, so your job is to make it yours and use it every day.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <FeatureCard icon={<Contact className="size-5" />} accent="blue" title="Contacts" text="Every buyer, owner and partner in one list, with their full history." />
          <FeatureCard icon={<MessageSquare className="size-5" />} accent="violet" title="Conversations" text="Texts and emails with buyers, all in one inbox." />
          <FeatureCard icon={<Calendar className="size-5" />} accent="green" title="Calendars" text="Buyers book consultations with you online." />
          <FeatureCard icon={<ListChecks className="size-5" />} accent="amber" title="Pipeline" text="Every buyer is one card. Move the card and the system does the rest." />
          <FeatureCard icon={<Globe className="size-5" />} accent="teal" title="Website and funnels" text="Your branded website and lead pages, ready to edit." />
          <FeatureCard icon={<Zap className="size-5" />} accent="slate" title="Automations" text="Messages, tasks and reminders that run by themselves." />
          <FeatureCard icon={<Phone className="size-5" />} accent="red" title="Phone and email" text="Your own business number and email domain." />
          <FeatureCard icon={<Settings className="size-5" />} accent="blue" title="Custom values" text="Your business details, filled in once and used everywhere." />
        </div>
      </section>

      {/* Ready for you vs. set up by you */}
      <section className="py-10">
        <h2 className="text-2xl font-extrabold">Ready for you vs. set up by you</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="card p-6">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="size-5 text-[var(--green-fg)]" />
              <h3 className="font-display text-lg font-bold">Already built for you</h3>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li className="flex gap-2"><span className="mt-0.5 text-[var(--green-fg)]">✓</span>A website with seven pages: Home, Property Owners, Realtors, Contact, About, Terms of Use, and Privacy Policy</li>
              <li className="flex gap-2"><span className="mt-0.5 text-[var(--green-fg)]">✓</span>Lead funnels to capture buyers</li>
              <li className="flex gap-2"><span className="mt-0.5 text-[var(--green-fg)]">✓</span>A pipeline with every stage from first contact to keys</li>
              <li className="flex gap-2"><span className="mt-0.5 text-[var(--green-fg)]">✓</span>Automated messages, tasks and reminders</li>
              <li className="flex gap-2"><span className="mt-0.5 text-[var(--green-fg)]">✓</span>Email templates</li>
              <li className="flex gap-2"><span className="mt-0.5 text-[var(--green-fg)]">✓</span>A consultation calendar</li>
            </ul>
          </div>
          <div className="card p-6">
            <div className="flex items-center gap-2">
              <Rocket className="size-5 text-[var(--amber-fg)]" />
              <h3 className="font-display text-lg font-bold">You set up (once)</h3>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li className="flex gap-2"><span className="mt-0.5 text-[var(--amber-fg)]">→</span>Your business details and custom values</li>
              <li className="flex gap-2"><span className="mt-0.5 text-[var(--amber-fg)]">→</span>Your own domain for email and your website</li>
              <li className="flex gap-2"><span className="mt-0.5 text-[var(--amber-fg)]">→</span>Your funnel links and your phone number</li>
              <li className="flex gap-2"><span className="mt-0.5 text-[var(--amber-fg)]">→</span>Your consultation calendar and availability</li>
              <li className="flex gap-2"><span className="mt-0.5 text-[var(--amber-fg)]">→</span>Your logo, photos and website text</li>
            </ul>
          </div>
        </div>
        <p className="mt-3 text-center text-sm font-medium text-muted">Module 1 walks you through every item on the right.</p>
      </section>

      {/* Your learning path */}
      <section className="py-10">
        <h2 className="text-2xl font-extrabold">Your learning path</h2>
        <p className="mt-1 text-muted">Three steps to master the system.</p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <StepCard step={1} accent="blue" title="Getting started" desc="Set up your account, done once." detail="Module 1 · 5 lessons" />
          <StepCard step={2} accent="teal" title="Website and funnels" desc="Make your site your own." detail="Module 2 · 1 lesson" />
          <StepCard step={3} accent="amber" title="Using your system" desc="The pipeline, forms and your daily routine." badge="Coming soon" />
        </div>
      </section>

      {/* Modules */}
      <section className="py-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold">Lesson modules</h2>
            <p className="mt-1 text-muted">Watch them in order the first time, then come back to any section when you need it.</p>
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

      {/* A first look at your pipeline */}
      <section className="py-10">
        <h2 className="text-2xl font-extrabold">A first look at your pipeline</h2>
        <p className="mt-1 max-w-2xl text-muted">
          Once you&apos;re live, this is how every buyer moves through your system. The &quot;Using your system&quot;
          module covers it in depth.
        </p>

        {/* Three players */}
        <div className="mt-6 grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
          <PlayerCard icon={<User className="size-5" />} accent="blue" title="You" text="Do the real work: calls, meetings, reviews, deals" />
          <Plus />
          <PlayerCard icon={<Home className="size-5" />} accent="amber" title="The buyer" text="Fills a few forms and always knows the next step" />
          <Plus />
          <PlayerCard icon={<CircuitBoard className="size-5" />} accent="green" title="The system" text="Sends messages, creates your tasks, runs reminders" />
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

        {/* How the card works */}
        <div className="card mt-6 p-6">
          <h3 className="font-display text-lg font-bold">How the card works</h3>
          <p className="mt-1 text-sm text-muted">
            Each buyer is one card on the pipeline. Moving the card is what tells the system what to do.
          </p>
          <div className="mt-4 grid items-center gap-6 md:grid-cols-[1fr_auto_1.1fr]">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-line bg-surface-2 p-4 text-center">
                <p className="text-sm font-semibold text-muted">Stage A</p>
                <div className="mt-3 h-12 rounded-lg border-2 border-dashed border-[var(--blue-fg)]/60" />
              </div>
              <div className="rounded-xl border border-line bg-surface-2 p-4 text-center">
                <p className="text-sm font-semibold text-muted">Stage B</p>
                <div className="mt-3 flex h-12 items-center gap-2 rounded-lg border-2 border-[var(--blue-fg)] bg-surface px-2 text-left">
                  <span className="grid size-6 place-items-center rounded-full bg-[var(--blue-bg)] text-[10px] font-bold text-[var(--blue-fg)]">JD</span>
                  <span className="text-xs leading-tight"><b>Jane Doe</b><br /><span className="text-muted">Homebuyer</span></span>
                </div>
              </div>
            </div>
            <div className="hidden flex-col items-center text-xs text-muted md:flex">
              20 s later
              <ArrowRight className="size-6" />
            </div>
            <ul className="grid gap-2.5 text-sm font-semibold">
              <li className="accent-amber flex items-center gap-2 rounded-lg bg-a-bg px-4 py-3"><Mail className="size-4 text-a" /> The buyer gets the right message</li>
              <li className="accent-green flex items-center gap-2 rounded-lg bg-a-bg px-4 py-3"><ListChecks className="size-4 text-a" /> You get a task with clear steps</li>
              <li className="accent-blue flex items-center gap-2 rounded-lg bg-a-bg px-4 py-3"><RotateCw className="size-4 text-a" /> Old reminders stop, new ones start</li>
            </ul>
          </div>
          <p className="mt-5 flex items-center gap-2 rounded-lg border border-gold-line bg-gold-bg px-4 py-2.5 text-sm">
            <BellRing className="size-4 text-gold" />
            Moved a card by mistake? Move it back within <b>20 seconds</b> and nothing is sent.
          </p>
        </div>

        {/* Journey */}
        <div className="card mt-6 divide-y divide-line px-5">
          <div className="py-4">
            <h3 className="font-display text-lg font-bold">The whole journey: 20 stages</h3>
            <p className="text-sm text-muted">This is the usual road from first contact to keys.</p>
          </div>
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
                      <span className="grid size-5 place-items-center rounded-full bg-a text-[10px] font-bold text-surface">{n ?? "·"}</span>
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

      {/* Help strip */}
      <section className="py-10">
        <div className="grid gap-3 md:grid-cols-3">
          <HelpCard icon={<PlayCircle className="size-5" />} accent="blue" title="Watch for free" text="Every lesson is open. No account needed to learn the system." />
          <HelpCard icon={<MessageCircleQuestion className="size-5" />} accent="violet" title="Ask under any lesson" text="Sign in to comment or ask a question. Answers stay for the next student." />
          <HelpCard icon={<BookOpen className="size-5" />} accent="green" title="Read the written guide" text="Every stage, form and payment, laid out step by step." href="/docs/buyer" />
        </div>
      </section>

      {/* CTA */}
      <section className="py-10">
        <div className="rounded-2xl border border-line bg-surface-2 px-8 py-12 text-center">
          <h2 className="text-3xl font-extrabold">Ready to set up your system?</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">Start with Module 1. In about 17 minutes, you&apos;ll know exactly how to get your account live.</p>
          <Link href={firstVideo ? `/learn/${firstVideo.module.slug}/${firstVideo.slug}` : "/learn"} className="btn-primary mt-7">
            Start with Module 1 <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

function HeroPlayer({ video }: { video: Awaited<ReturnType<typeof getFirstVideo>> }) {
  const hasVideo = video && video.module;
  return (
    <div className="card relative overflow-hidden p-3 shadow-[0_30px_60px_-30px_rgba(28,35,51,0.35)]">
      <div className="relative aspect-video overflow-hidden rounded-xl bg-gradient-to-br from-[var(--blue-bg)] via-[var(--violet-bg)] to-[var(--green-bg)]">
        {hasVideo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={posterSrc(video, 640)} alt="" className="size-full object-cover" />
        )}
        <div className="absolute left-5 top-5 flex gap-2">
          <span className="accent-blue pill"><span className="size-1.5 rounded-full bg-a" />Your account</span>
          <span className="accent-violet pill">Your domain</span>
        </div>
        <div className="absolute bottom-16 right-5 flex gap-2">
          <span className="accent-green pill">Go live</span>
        </div>
        {hasVideo && (
          <Link href={`/learn/${video.module.slug}/${video.slug}`} className="absolute inset-0 grid place-items-center">
            <span className="grid size-16 place-items-center rounded-full bg-surface shadow-lg">
              <PlayCircle className="size-8 text-fg" />
            </span>
          </Link>
        )}
        {!hasVideo && (
          <div className="absolute inset-0 grid place-items-center">
            <span className="grid size-16 place-items-center rounded-full bg-surface shadow-lg">
              <PlayCircle className="size-8 text-fg" />
            </span>
          </div>
        )}
        <div className="absolute inset-x-4 bottom-4">
          <div className="h-1.5 overflow-hidden rounded-full bg-surface/70">
            <div className="h-full w-0 rounded-full bg-ink" />
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between px-2 pb-1 pt-3">
        <div>
          <p className="eyebrow text-[var(--blue-fg)]">
            {hasVideo ? `Module ${(video.module.position ?? 0) + 1} · ${video.module.eyebrow || video.module.title}` : "Module 1 · Getting started"}
          </p>
          <p className="font-display font-bold">
            {hasVideo ? video.title : "Welcome and account tour"}
          </p>
        </div>
        <span className="text-xs font-medium text-muted">
          {hasVideo ? formatDuration(video.durationSec) : ""}
        </span>
      </div>
    </div>
  );
}

function FeatureCard({ icon, accent, title, text }: { icon: React.ReactNode; accent: string; title: string; text: string }) {
  return (
    <div className={cn(`accent-${accent}`, "card p-5")}>
      <span className="grid size-10 place-items-center rounded-lg bg-a-bg text-a">{icon}</span>
      <h3 className="mt-3 font-extrabold">{title}</h3>
      <p className="mt-1 text-sm text-muted">{text}</p>
    </div>
  );
}

function StepCard({ step, accent, title, desc, detail, badge }: { step: number; accent: string; title: string; desc: string; detail?: string; badge?: string }) {
  return (
    <div className={cn(`accent-${accent}`, "card relative p-5")}>
      <span className="grid size-9 place-items-center rounded-full bg-a-bg text-sm font-bold text-a">{step}</span>
      <h3 className="mt-3 font-extrabold">{title}</h3>
      <p className="mt-1 text-sm text-muted">{desc}</p>
      {detail && <p className="mt-2 text-xs font-medium text-a">{detail}</p>}
      {badge && <span className="absolute right-4 top-4 rounded-full bg-a-bg px-2.5 py-1 text-[11px] font-bold text-a">{badge}</span>}
    </div>
  );
}

function PlayerCard({ icon, accent, title, text }: { icon: React.ReactNode; accent: string; title: string; text: string }) {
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

function HelpCard({ icon, accent, title, text, href }: { icon: React.ReactNode; accent: string; title: string; text: string; href?: string }) {
  const inner = (
    <>
      <span className="grid size-10 place-items-center rounded-lg bg-a-bg text-a">{icon}</span>
      <h3 className="mt-3 font-extrabold">{title}</h3>
      <p className="mt-1 text-sm text-muted">{text}</p>
    </>
  );
  const cls = cn(`accent-${accent}`, "card block p-5");
  return href ? (
    <Link href={href} className={cn(cls, "transition hover:border-a-line")}>{inner}</Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}
