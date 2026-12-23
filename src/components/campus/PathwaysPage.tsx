import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Star } from "lucide-react";
import familyLaptop from "@/assets/certily/hero-main.webp";
import {
  JOURNEY,
  PATHWAY_CARDS,
  PATHWAYS_PAGE,
  type PathwayCard,
} from "@/lib/certily";

function PathwayCardView({ pathway }: { pathway: PathwayCard }) {
  return (
    <article className="overflow-hidden rounded-[28px] border border-[#E4E2F0] bg-white">
      <div
        className="px-5 py-5 text-white sm:px-6"
        style={{ backgroundColor: pathway.accent, color: pathway.text }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] opacity-75">
              {pathway.age}
            </p>
            <h3 className="mt-1 font-display text-2xl font-extrabold">{pathway.title}</h3>
          </div>
          <span className="shrink-0 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-[#0D0C1D]">
            {pathway.hours}
          </span>
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {pathway.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-current/20 bg-white/15 px-2.5 py-1 text-[11px] font-semibold"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <ol className="grid gap-3 sm:grid-cols-5">
          {pathway.stages.map((stage, index) => (
            <li key={stage.label} className="relative">
              <span
                className="flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold"
                style={{ backgroundColor: pathway.accent, color: pathway.text }}
              >
                {index + 1}
              </span>
              <p className="mt-2 text-[10px] font-bold uppercase tracking-wide text-[#9896A9]">
                {stage.label}
              </p>
              <p className="mt-1 text-sm font-bold leading-snug text-[#0D0C1D]">{stage.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#5A5872]">{stage.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-5 rounded-2xl bg-[#F7F8FC] px-4 py-3">
          <p className="text-[10px] font-bold uppercase tracking-wide text-[#9896A9]">
            Portfolio outcome
          </p>
          <p className="mt-1 text-sm font-semibold leading-relaxed text-[#0D0C1D]">
            {pathway.outcome}
          </p>
        </div>
        <Link
          to="/ai-courses/$age"
          params={{ age: pathway.id }}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#5B4CF5] hover:text-[#4A3BE8]"
        >
          Explore {pathway.age} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

export function PathwaysPage() {
  return (
    <div className="overflow-x-hidden bg-white text-[#0D0C1D]">
      <section className="relative overflow-hidden bg-[#F7F8FC] pb-16 pt-28 sm:pb-20 lg:pt-32">
        <div className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-[#5B4CF5]/10 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <nav aria-label="Breadcrumb" className="text-xs text-[#5A5872]">
              <Link to="/" className="hover:text-[#0D0C1D]">Home</Link>
              <span className="mx-1.5">›</span>
              <span className="font-bold text-[#0D0C1D]">Skills & pathways</span>
            </nav>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#E4E2F0] bg-white px-3 py-1.5 text-xs font-bold text-[#5A5872]">
              <span className="h-2 w-2 rounded-full bg-[#5B4CF5]" />
              6 pathways · Nursery to Professional
            </div>
            <h1 className="mt-6 max-w-3xl font-display text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl xl:text-[3.8rem]">
              {PATHWAYS_PAGE.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#5A5872] sm:text-lg">
              {PATHWAYS_PAGE.body}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/learning"
                className="inline-flex h-12 items-center rounded-full bg-[#5B4CF5] px-7 text-sm font-bold text-white shadow-[0_12px_30px_-12px_rgba(91,76,245,0.6)] hover:bg-[#4A3BE8]"
              >
                Find your starting point
              </Link>
              <Link
                to="/learning/select"
                className="inline-flex h-12 items-center rounded-full border border-[#E4E2F0] bg-white px-7 text-sm font-bold hover:bg-[#F7F8FC]"
              >
                Compare packages
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-[32px] border border-[#E4E2F0] bg-white p-3 shadow-[0_24px_70px_-40px_rgba(15,21,51,0.35)]">
              <img
                src={familyLaptop}
                alt="Learners following a structured AI and coding pathway"
                className="aspect-[5/4] w-full rounded-[24px] object-cover"
              />
            </div>
            <div className="absolute -bottom-5 left-5 rounded-2xl bg-white px-4 py-3 shadow-xl">
              <p className="text-xs font-bold text-[#0D0C1D]">5 certificates + badge</p>
              <p className="mt-0.5 text-[11px] text-[#5A5872]">For a full category pathway</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#5B4CF5]">The skills journey</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Grow from first patterns to professional AI
          </h2>
        </div>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {JOURNEY.map((stage) => (
            <div
              key={stage.id}
              className="min-h-52 rounded-[24px] p-5"
              style={{ backgroundColor: stage.color, color: stage.text }}
            >
              <p className="text-[11px] font-bold uppercase tracking-wide opacity-75">{stage.grade}</p>
              <h3 className="mt-2 font-display text-xl font-extrabold">{stage.label}</h3>
              <ul className="mt-5 space-y-2">
                {stage.skills.map((skill) => (
                  <li key={skill} className="flex gap-2 text-xs font-semibold">
                    <span aria-hidden>✦</span>
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#F7F8FC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#5B4CF5]">
              Six suggested pathways
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Pick a starting point, then grow
            </h2>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {PATHWAY_CARDS.map((pathway) => (
              <PathwayCardView key={pathway.id} pathway={pathway} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-[28px] border border-[#E4E2F0] bg-white p-6 sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#5B4CF5] text-white">
              <Star className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-display text-2xl font-extrabold">Full category pathway</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5A5872]">
              Complete all five certifications in one category to earn every certificate, issued separately via Certifier, and the category completion badge.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-[#0D0C1D]">
              {["Five certifications", "100 hours", "Category completion badge"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#5B4CF5]" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
          <article className="rounded-[28px] bg-[#121032] p-6 text-white sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/60">Cross-category progression</p>
            <h2 className="mt-3 font-display text-2xl font-extrabold">Mixed ages or changing goals?</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              Choose five certifications across stages or roles, with diagnostic placement and advisor approval.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex h-11 items-center rounded-full bg-white px-6 text-sm font-bold text-[#121032] hover:bg-white/90"
            >
              Book a placement chat
            </Link>
          </article>
        </div>
      </section>

      <section className="border-t border-[#E4E2F0] bg-[#F7F8FC] py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 className="font-display text-3xl font-extrabold">Pathway questions</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              ["Do we have to complete a whole pathway?", "No. Stop after any certificate."],
              ["Can a learner skip ahead?", "Prerequisites are listed on every certification."],
              ["What happens at the end?", "A showcase, capstone defence or viva, depending on the stage."],
            ].map(([question, answer]) => (
              <div key={question} className="rounded-2xl bg-white p-5 ring-1 ring-[#E4E2F0]">
                <h3 className="text-sm font-bold">{question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5A5872]">{answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
