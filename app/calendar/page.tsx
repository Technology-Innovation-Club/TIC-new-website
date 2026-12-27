import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Compass,
  Cpu,
  Handshake,
  Info,
  MapPin,
  Megaphone,
  PartyPopper,
  Presentation,
  Sparkles,
  Clock,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { AnimatedSection } from "@/components/ui/motion";
import {
  ACTIVITY_WEEKS,
  DATES_CHECKED,
  EXAM_SEASON,
  KIND_LABELS,
  PARTNER_EMAIL,
  PAU_CALENDAR_URL,
  PHASES,
  SCHEDULE,
  TECH_EXPO,
  partnerMailto,
  type EventKind,
  type ExternalHackathon,
  type ScheduleItem,
} from "@/lib/club-calendar";

export const metadata: Metadata = {
  title: "Calendar | Tech Innovation Club",
  description:
    "The Tech Innovation Club calendar for second semester 2026/27: twelve activity weeks from January to April 2027, revision week, exams and the PAU Tech Expo.",
};

const EYEBROW =
  "text-xs font-extrabold uppercase tracking-[0.2em] text-primary/70 dark:text-foreground/60";

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-gold";

const KIND_STYLES: Record<EventKind, string> = {
  kickoff:
    "border-secondary/25 bg-secondary/10 text-secondary dark:border-secondary/60 dark:bg-secondary/25 dark:text-[#cfc4ff]",
  hackathon:
    "border-gold/60 bg-gold/20 text-[#7a4d00] dark:border-gold/50 dark:bg-gold/15 dark:text-gold",
  talk: "border-sky-500/25 bg-sky-500/10 text-sky-700 dark:border-sky-400/30 dark:bg-sky-400/10 dark:text-sky-300",
  visit:
    "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300",
  workshop:
    "border-fuchsia-500/25 bg-fuchsia-500/10 text-fuchsia-700 dark:border-fuchsia-400/30 dark:bg-fuchsia-400/10 dark:text-fuchsia-300",
  career:
    "border-teal-500/25 bg-teal-500/10 text-teal-700 dark:border-teal-400/30 dark:bg-teal-400/10 dark:text-teal-300",
  social:
    "border-rose-500/25 bg-rose-500/10 text-rose-700 dark:border-rose-400/30 dark:bg-rose-400/10 dark:text-rose-300",
  academic:
    "border-foreground/15 bg-muted text-foreground/70 dark:border-white/15 dark:bg-white/5 dark:text-foreground/75",
};

const KIND_ICONS: Record<EventKind, LucideIcon> = {
  kickoff: Megaphone,
  hackathon: Trophy,
  talk: Presentation,
  visit: Building2,
  workshop: Cpu,
  career: Compass,
  social: PartyPopper,
  academic: BookOpen,
};

export default function CalendarPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main id="main">
        <Hero />
        <AtAGlance />
        <ActivityWeeks />
        <ExamSeason />
        <PartnerCta />
      </main>
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative w-full overflow-hidden border-b border-white/10 bg-primary py-16 text-white dark:border-border dark:bg-background dark:text-foreground sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-secondary/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-gold/10 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-7xl items-end gap-10 px-4 sm:px-6 lg:grid-cols-[1.35fr_1fr] lg:gap-14 lg:px-8">
        <AnimatedSection>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-gold sm:text-sm">
            Calendar · Second semester 2026/27
          </p>
          <h1 className="mt-4 text-balance text-4xl text-white dark:text-foreground sm:text-6xl">
            The TIC semester, week by week.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 dark:text-foreground/80 sm:text-lg">
            Twelve weeks of talks, visits, hackathons and games, then exam prep, exams and the PAU
            Tech Expo. Every date below is tentative, so check back before you plan around one.
          </p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/15 px-4 py-2 text-sm font-semibold text-gold">
            <span aria-hidden="true" className="text-base leading-none">
              *
            </span>
            Tentative date. It can change.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#at-a-glance"
              className="inline-flex items-center gap-2 rounded-xl bg-gold px-5 py-3 text-sm font-bold text-primary transition-colors hover:bg-[#ffbe4d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              At a glance
              <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a
              href={partnerMailto()}
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold dark:border-border dark:text-foreground dark:hover:bg-muted"
            >
              <Handshake size={16} aria-hidden="true" />
              Partner with us
            </a>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <aside
            aria-label="How the semester runs"
            className="rounded-2xl border border-white/15 bg-white/[0.07] p-6 dark:border-border dark:bg-card sm:p-7"
          >
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-gold">
              How the semester runs
            </p>
            <ol className="mt-5">
              {PHASES.map((phase, index) => (
                <li key={phase.id} className="flex gap-4 pb-5 last:pb-0">
                  <div className="flex flex-col items-center" aria-hidden="true">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/25 text-xs font-bold text-white dark:border-border dark:text-foreground">
                      {index + 1}
                    </span>
                    {index < PHASES.length - 1 && (
                      <span className="mt-1 w-px flex-1 bg-white/20 dark:bg-border" />
                    )}
                  </div>
                  <a
                    href={`#${phase.id}`}
                    className={`group -mt-0.5 block flex-1 rounded-lg py-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold`}
                  >
                    <span className="block text-sm font-semibold text-white transition-colors group-hover:text-gold dark:text-foreground dark:group-hover:text-gold">
                      {phase.kicker} · {phase.title}
                    </span>
                    <span className="mt-0.5 block text-sm text-white/70 dark:text-foreground/70">
                      {phase.date}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </aside>
        </AnimatedSection>
      </div>
    </section>
  );
}

function AtAGlance() {
  return (
    <section
      id="at-a-glance"
      aria-labelledby="glance-heading"
      className="w-full scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <AnimatedSection>
          <p className={EYEBROW}>At a glance</p>
          <h2 id="glance-heading" className="mt-2 text-balance text-3xl sm:text-5xl">
            The semester in five phases
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-foreground/70">
            TIC activities run through the first twelve weeks of the semester. Then comes a study
            period, a lecture-free revision week, two weeks of exams and the PAU Tech Expo.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.05}>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PHASES.map((phase, index) => (
              <li key={phase.id} className="h-full">
                <a
                  href={`#${phase.id}`}
                  className={`group flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg dark:hover:border-white/20 ${FOCUS_RING}`}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-primary/70 dark:text-foreground/65">
                      {phase.kicker}
                    </span>
                    <span
                      aria-hidden="true"
                      className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-muted text-[11px] font-bold text-primary dark:bg-white/10 dark:text-foreground"
                    >
                      {index + 1}
                    </span>
                  </span>
                  <span className="mt-3 font-poppins text-lg font-semibold text-primary dark:text-foreground">
                    {phase.title}
                  </span>
                  <span className="mt-1 text-sm font-semibold text-foreground/70">
                    {phase.date}
                  </span>
                  <span className="mt-2 text-sm leading-relaxed text-foreground/65">
                    {phase.blurb}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </AnimatedSection>

        <AnimatedSection delay={0.05}>
          <nav
            aria-label="Jump to a week or phase"
            className="mt-8 rounded-2xl border border-border bg-muted/50 p-5 sm:p-6"
          >
            <p className={EYEBROW}>Jump to a week or phase</p>
            <ul className="mt-4 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-4">
              {SCHEDULE.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`flex flex-wrap items-baseline gap-x-2 gap-y-0.5 rounded-lg border border-transparent px-3 py-2 text-sm transition-colors hover:border-border hover:bg-card ${FOCUS_RING}`}
                  >
                    <span className="whitespace-nowrap font-semibold text-primary dark:text-foreground">
                      {item.label}
                    </span>
                    <span aria-hidden="true" className="text-foreground/35">
                      ·
                    </span>
                    <span className="text-foreground/70">{item.short}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </AnimatedSection>

        <AnimatedSection delay={0.05}>
          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-gold/45 bg-gold/10 p-5 sm:flex-row sm:gap-5 sm:p-6">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/50 bg-gold/20 text-[#7a4d00] dark:text-gold">
              <Info size={20} aria-hidden="true" />
            </div>
            <div className="text-sm leading-relaxed text-foreground/80 sm:text-[15px]">
              <p className="font-poppins font-semibold text-foreground">How the dates work</p>
              <p className="mt-1">
                PAU&apos;s official 2026/27 calendar lists lectures from Mon 18 Jan to Fri 30 Apr
                2027*, revision week from Mon 3 to Fri 7 May 2027*, and exams from Sat 8 to Fri 21
                May 2027*. TIC activities fill the first 12 weeks and end on Sat 10 Apr 2027*. The
                three remaining lecture weeks (Mon 12 to Fri 30 Apr 2027*) are a study period with
                no TIC activities. Week 13 is the lecture-free revision week, Weeks 14 and 15 are
                the two exam weeks, and the PAU Tech Expo follows in the week after exams. PAU
                internships begin on Mon 24 May 2027*.{" "}
                <a
                  href={PAU_CALENDAR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary dark:text-gold dark:decoration-gold/40 dark:hover:decoration-gold"
                >
                  PAU academic calendar
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>{" "}
                (checked {DATES_CHECKED}).
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function ActivityWeeks() {
  return (
    <section
      id="weeks"
      aria-labelledby="weeks-heading"
      className="w-full scroll-mt-20 border-y border-border bg-muted/50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <AnimatedSection>
          <p className={EYEBROW}>Week by week</p>
          <h2 id="weeks-heading" className="mt-2 text-balance text-3xl sm:text-5xl">
            Weeks 1-12: Activity weeks
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-foreground/70">
            One activity each week, starting in the first week of lectures. Dates show the Monday
            to Friday of each week unless a Saturday is listed. Every date is tentative.
          </p>
        </AnimatedSection>

        <ol className="mt-12 space-y-6">
          {ACTIVITY_WEEKS.map((item) => (
            <WeekCard key={item.id} item={item} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function WeekCard({ item }: { item: ScheduleItem }) {
  const Icon = KIND_ICONS[item.kind];
  const weekNumber = item.label.replace("Week ", "").padStart(2, "0");

  return (
    <li id={item.id} className="scroll-mt-24 grid gap-4 md:grid-cols-[5rem_1fr] md:gap-6">
      <div className="hidden flex-col items-center pt-2 md:flex" aria-hidden="true">
        <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-foreground/60">
          Week
        </span>
        <span className="mt-1 font-poppins text-4xl font-semibold leading-none text-primary dark:text-gold">
          {weekNumber}
        </span>
        <span className="mt-4 w-px flex-1 bg-border" />
      </div>

      <article className="rounded-2xl border border-border bg-card p-5 tic-shadow transition-shadow hover:shadow-lg sm:p-7">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <p className="flex flex-wrap items-center gap-x-2 text-sm font-semibold text-foreground/70">
            <span className="text-primary dark:text-gold">{item.label}</span>
            <span aria-hidden="true">·</span>
            <span>{item.date}</span>
          </p>
          <span
            className={`ml-auto inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${KIND_STYLES[item.kind]}`}
          >
            <Icon size={13} aria-hidden="true" />
            {KIND_LABELS[item.kind]}
          </span>
        </div>

        <h3 className="mt-4 text-balance font-poppins text-xl font-semibold text-primary dark:text-foreground sm:text-2xl">
          {item.title}
        </h3>

        {(item.when || item.where) && (
          <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-foreground/65">
            {item.when && (
              <span className="inline-flex items-center gap-1.5">
                <Clock size={14} aria-hidden="true" />
                {item.when}
              </span>
            )}
            {item.where && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} aria-hidden="true" />
                {item.where}
              </span>
            )}
          </p>
        )}

        <p className="mt-4 leading-relaxed text-foreground/80">{item.summary}</p>

        {item.hackathons && <HackathonPrimer hackathons={item.hackathons} />}
        <ItemDetails item={item} />

        {item.note && (
          <p className="mt-4 rounded-xl border border-border bg-muted/60 px-4 py-3 text-sm leading-relaxed text-foreground/70">
            {item.note}
          </p>
        )}

        <PartnerAction title={item.title} hint="Want to support this event?" />
      </article>
    </li>
  );
}

function HackathonPrimer({ hackathons }: { hackathons: ExternalHackathon[] }) {
  return (
    <div className="mt-6 rounded-2xl border border-border bg-muted/50 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-bold text-foreground">Hackathons to watch</p>
        <p className="text-xs text-foreground/65">Checked on Devpost, {DATES_CHECKED}</p>
      </div>
      <ul className="mt-4 grid gap-3">
        {hackathons.map((hackathon) => {
          const isOpen = hackathon.status === "Open now";
          return (
            <li key={hackathon.url} className="rounded-xl border border-border bg-card p-4">
              <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                <a
                  href={hackathon.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group text-balance rounded-sm font-poppins text-base font-semibold text-primary underline decoration-primary/25 underline-offset-4 transition-colors hover:decoration-primary dark:text-gold dark:decoration-gold/30 dark:hover:decoration-gold ${FOCUS_RING}`}
                >
                  {hackathon.name}
                  <ArrowUpRight
                    size={15}
                    className="ml-1 inline-block align-[-0.125em]"
                    aria-hidden="true"
                  />
                </a>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${
                    isOpen
                      ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300"
                      : "border-gold/50 bg-gold/15 text-[#7a4d00] dark:border-gold/40 dark:bg-gold/10 dark:text-gold"
                  }`}
                >
                  {hackathon.status}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-foreground/75">
                {hackathon.description}
              </p>
              <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-foreground/60">
                <span>{hackathon.deadline}</span>
                <span aria-hidden="true">·</span>
                <span>{hackathon.format}</span>
              </p>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-xs leading-relaxed text-foreground/65">
        Dates and rules can change. Recheck each event page on Devpost before you register, and
        only enter hackathons that allow students in your country.
      </p>
    </div>
  );
}

function ItemDetails({ item }: { item: ScheduleItem }) {
  if (!item.details?.length) return null;

  return (
    <details className="group mt-5 border-t border-border pt-4">
      <summary
        className={`inline-flex cursor-pointer list-none items-center gap-2 rounded-lg text-sm font-bold text-primary dark:text-gold [&::-webkit-details-marker]:hidden ${FOCUS_RING}`}
      >
        See details
        <ChevronDown
          size={16}
          className="transition-transform duration-200 group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <div className="mt-4 space-y-5">
        {item.details.map((section) => (
          <div key={section.title}>
            <p className="text-sm font-bold text-foreground">{section.title}</p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-foreground/75 marker:text-foreground/35">
              {section.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </details>
  );
}

function PartnerAction({ title, hint }: { title: string; hint: string }) {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
      <p className="text-sm text-foreground/60">{hint}</p>
      <a
        href={partnerMailto(title)}
        aria-label={`Partner with us on ${title}`}
        className={`inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:bg-gold dark:text-[#10014c] dark:hover:bg-[#ffbe4d]`}
      >
        <Handshake size={16} aria-hidden="true" />
        Partner with us
      </a>
    </div>
  );
}

function ExamSeason() {
  return (
    <section
      id="exam-season"
      aria-labelledby="exam-heading"
      className="w-full scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <AnimatedSection>
          <p className={EYEBROW}>After the activity weeks</p>
          <h2 id="exam-heading" className="mt-2 text-balance text-3xl sm:text-5xl">
            Study period, exams and the PAU Tech Expo
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-foreground/70">
            TIC activities end in April, but PAU lectures continue to the end of the month. Here is
            how the rest of the semester runs.
          </p>
        </AnimatedSection>

        <ol className="mt-10 space-y-4">
          {EXAM_SEASON.map((item) => (
            <PhaseRow key={item.id} item={item} />
          ))}
          <li id={TECH_EXPO.id} className="scroll-mt-24 pt-4">
            <ExpoCard item={TECH_EXPO} />
          </li>
        </ol>
      </div>
    </section>
  );
}

function PhaseRow({ item }: { item: ScheduleItem }) {
  const Icon = KIND_ICONS[item.kind];

  return (
    <li id={item.id} className="scroll-mt-24">
      <article className="rounded-2xl border border-dashed border-foreground/20 bg-muted/50 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <p className="flex flex-wrap items-center gap-x-2 text-sm font-semibold text-foreground/70">
            <span className="text-primary dark:text-gold">{item.label}</span>
            <span aria-hidden="true">·</span>
            <span>{item.date}</span>
          </p>
          <span
            className={`ml-auto inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${KIND_STYLES[item.kind]}`}
          >
            <Icon size={13} aria-hidden="true" />
            {KIND_LABELS[item.kind]}
          </span>
        </div>

        <h3 className="mt-3 text-balance font-poppins text-lg font-semibold text-primary dark:text-foreground sm:text-xl">
          {item.title}
        </h3>
        <p className="mt-2 leading-relaxed text-foreground/75">{item.summary}</p>
        {item.note && <p className="mt-2 text-sm text-foreground/65">{item.note}</p>}

        <PartnerAction title={item.title} hint="Want to partner on this phase?" />
      </article>
    </li>
  );
}

function ExpoCard({ item }: { item: ScheduleItem }) {
  return (
    <article className="relative overflow-hidden rounded-3xl border border-white/10 bg-primary p-6 text-white tic-shadow dark:border-border dark:bg-card dark:text-foreground sm:p-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold/20 blur-3xl"
      />
      <div className="relative">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-gold/15 px-3 py-1 text-xs font-bold text-gold">
            <Trophy size={13} aria-hidden="true" />
            {KIND_LABELS[item.kind]}
          </span>
          <span className="rounded-full border border-white/20 px-3 py-1 text-xs font-semibold text-white/80 dark:border-border dark:text-foreground/75">
            Tentative details*
          </span>
        </div>

        <p className="mt-5 flex flex-wrap items-center gap-x-2 text-sm font-semibold text-white/75 dark:text-foreground/70">
          <span className="text-gold">{item.label}</span>
          <span aria-hidden="true">·</span>
          <span>{item.date}</span>
        </p>
        <h3 className="mt-2 text-balance font-poppins text-3xl font-semibold text-white dark:text-foreground sm:text-4xl">
          {item.title}
        </h3>
        <p className="mt-4 max-w-2xl leading-relaxed text-white/80 dark:text-foreground/80">
          {item.summary}
        </p>

        {item.details?.[0] && (
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {item.details[0].points.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2 text-sm text-white/85 dark:text-foreground/80"
              >
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}

        {item.note && (
          <p className="mt-5 text-sm leading-relaxed text-white/65 dark:text-foreground/60">
            {item.note}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
          <a
            href={partnerMailto(item.title)}
            aria-label={`Partner with us on the ${item.title}`}
            className="inline-flex items-center gap-2 rounded-xl bg-gold px-5 py-3 text-sm font-bold text-primary transition-colors hover:bg-[#ffbe4d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <Handshake size={16} aria-hidden="true" />
            Partner with us
          </a>
          {item.where && (
            <span className="inline-flex items-center gap-1.5 text-sm text-white/70 dark:text-foreground/65">
              <MapPin size={14} aria-hidden="true" />
              {item.where}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

function PartnerCta() {
  return (
    <section aria-labelledby="partner-heading" className="w-full px-4 pb-20 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl rounded-3xl border border-border bg-card p-8 tic-shadow sm:p-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className={EYEBROW}>Partners and sponsors</p>
            <h2 id="partner-heading" className="mt-2 text-balance text-3xl sm:text-4xl">
              Build with TIC this semester
            </h2>
            <p className="mt-3 leading-relaxed text-foreground/70">
              Sponsor a hackathon, host a company visit, give a talk or fund prizes. Every card on
              this calendar has a Partner with us button that opens an email draft with the details
              we need.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
            <a
              href={partnerMailto()}
              className={`inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-secondary dark:bg-gold dark:text-[#10014c] dark:hover:bg-[#ffbe4d] ${FOCUS_RING}`}
            >
              <Handshake size={16} aria-hidden="true" />
              Partner with us
            </a>
            <Link
              href="/partners"
              className={`inline-flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-bold text-primary transition-colors hover:bg-muted dark:text-foreground ${FOCUS_RING}`}
            >
              Partnership options
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2 text-sm font-semibold text-foreground/70 transition-colors hover:text-primary dark:hover:text-foreground ${FOCUS_RING}`}
            >
              <CalendarDays size={15} aria-hidden="true" />
              Contact TIC
            </Link>
          </div>
        </div>
        <p className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-border pt-5 text-sm text-foreground/60">
          <Sparkles size={15} className="text-gold" aria-hidden="true" />
          <span>Partner inbox:</span>
          <a
            href={`mailto:${PARTNER_EMAIL}`}
            className={`rounded-sm font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary dark:text-gold dark:decoration-gold/30 dark:hover:decoration-gold ${FOCUS_RING}`}
          >
            {PARTNER_EMAIL}
          </a>
        </p>
      </div>
    </section>
  );
}
