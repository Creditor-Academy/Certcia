import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import collegePhoto from "@/assets/certily/pathway-college-pdf.png";
import elementaryPhoto from "@/assets/certily/pathway-elementary-pdf.png";
import highPhoto from "@/assets/certily/pathway-high-pdf.png";
import middlePhoto from "@/assets/certily/pathway-middle-pdf.png";
import preElementaryPhoto from "@/assets/certily/pathway-pre-elementary-pdf.png";
import professionalPhoto from "@/assets/certily/pathway-professional-pdf.png";
import pathwaysHero from "@/assets/certily/pathways-hero-pdf.png";
import tutorRobot from "@/assets/certily/tutor-robot.webp";
import preStage1 from "@/assets/certily/pre-stage-1.png";
import preStage2 from "@/assets/certily/pre-stage-2.png";
import preStage3 from "@/assets/certily/pre-stage-3.png";
import preStage4 from "@/assets/certily/pre-stage-4.png";
import preStage5 from "@/assets/certily/pre-stage-5.png";
import elementaryStage1 from "@/assets/certily/elementary-stage-1.png";
import elementaryStage2 from "@/assets/certily/elementary-stage-2.png";
import elementaryStage3 from "@/assets/certily/elementary-stage-3.png";
import elementaryStage4 from "@/assets/certily/elementary-stage-4.png";
import elementaryStage5 from "@/assets/certily/elementary-stage-5.png";
import middleStage1 from "@/assets/certily/middle-stage-1.png";
import middleStage2 from "@/assets/certily/middle-stage-2.png";
import middleStage3 from "@/assets/certily/middle-stage-3.png";
import middleStage4 from "@/assets/certily/middle-stage-4.png";
import middleStage5 from "@/assets/certily/middle-stage-5.png";
import highStage1 from "@/assets/certily/high-stage-1.png";
import highStage2 from "@/assets/certily/high-stage-2.png";
import highStage3 from "@/assets/certily/high-stage-3.png";
import highStage4 from "@/assets/certily/high-stage-4.png";
import highStage5 from "@/assets/certily/high-stage-5.png";
import collegeStage1 from "@/assets/certily/college-stage-1.png";
import collegeStage2 from "@/assets/certily/college-stage-2.png";
import collegeStage3 from "@/assets/certily/college-stage-3.png";
import collegeStage4 from "@/assets/certily/college-stage-4.png";
import collegeStage5 from "@/assets/certily/college-stage-5.png";
import professionalStage1 from "@/assets/certily/professional-stage-1.png";
import professionalStage2 from "@/assets/certily/professional-stage-2.png";
import professionalStage3 from "@/assets/certily/professional-stage-3.png";
import professionalStage4 from "@/assets/certily/professional-stage-4.png";
import professionalStage5 from "@/assets/certily/professional-stage-5.png";
import {
  JOURNEY,
  PATHWAY_CARDS,
  PATHWAYS_PAGE,
  type PathwayCard,
} from "@/lib/certily";

const PATHWAY_PHOTOS: Record<string, string> = {
  "pre-elementary": preElementaryPhoto,
  elementary: elementaryPhoto,
  middle: middlePhoto,
  high: highPhoto,
  college: collegePhoto,
  professional: professionalPhoto,
};

const PATHWAY_STAGE_PHOTOS: Record<string, string[]> = {
  "pre-elementary": [preStage1, preStage2, preStage3, preStage4, preStage5],
  elementary: [elementaryStage1, elementaryStage2, elementaryStage3, elementaryStage4, elementaryStage5],
  middle: [middleStage1, middleStage2, middleStage3, middleStage4, middleStage5],
  high: [highStage1, highStage2, highStage3, highStage4, highStage5],
  college: [collegeStage1, collegeStage2, collegeStage3, collegeStage4, collegeStage5],
  professional: [
    professionalStage1,
    professionalStage2,
    professionalStage3,
    professionalStage4,
    professionalStage5,
  ],
};

function PathwayCardView({ pathway }: { pathway: PathwayCard }) {
  return (
    <article className="overflow-hidden rounded-[28px] border border-[#E4E2F0] bg-white shadow-[0_18px_45px_-38px_rgba(15,21,51,0.45)]">
      <div className="grid lg:grid-cols-[0.34fr_1fr]">
        <img
          src={PATHWAY_PHOTOS[pathway.id]}
          alt={`${pathway.age} learners`}
          loading="lazy"
          decoding="async"
          className="h-56 w-full object-cover lg:h-full"
        />
        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p
                className="inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em]"
                style={{ backgroundColor: pathway.accent, color: pathway.text }}
              >
                {pathway.age}
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold">{pathway.title}</h3>
            </div>
            <span
              className="shrink-0 rounded-full px-3 py-1.5 text-xs font-bold"
              style={{ backgroundColor: pathway.accent, color: pathway.text }}
            >
              {pathway.hours}
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {pathway.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-[#E4E2F0] bg-[#F7F8FC] px-2.5 py-1 text-[10px] font-semibold text-[#5A5872]"
              >
                {skill}
              </span>
            ))}
          </div>
          <ol className="mt-5 grid gap-2 sm:grid-cols-5">
            {pathway.stages.map((stage, index) => (
              <li key={stage.label} className="rounded-xl bg-[#F7F8FC] p-3">
                <img
                  src={PATHWAY_STAGE_PHOTOS[pathway.id][index]}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="mb-3 aspect-[4/3] w-full rounded-lg object-cover"
                />
                <p className="text-[9px] font-bold uppercase tracking-wide text-[#9896A9]">
                  {stage.label}
                </p>
                <p className="mt-1 text-xs font-bold leading-snug text-[#0D0C1D]">
                  {stage.title}
                </p>
                <p className="mt-1 text-[10px] leading-relaxed text-[#5A5872]">
                  {stage.body}
                </p>
                <span
                  aria-hidden
                  className="mt-2 block h-1 w-5 rounded-full"
                  style={{ backgroundColor: pathway.accent }}
                />
              </li>
            ))}
          </ol>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-wide text-[#9896A9]">
                Portfolio outcome
              </p>
              <p className="mt-1 text-xs font-semibold leading-relaxed text-[#0D0C1D]">
                {pathway.outcome}
              </p>
            </div>
            <Link
              to="/ai-courses/$age"
              params={{ age: pathway.id }}
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-[#5B4CF5] hover:text-[#4A3BE8]"
            >
              Explore {pathway.age} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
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
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E4E2F0] bg-white px-3 py-1.5 text-xs font-bold text-[#5A5872]">
              <span className="h-2 w-2 rounded-full bg-[#5B4CF5]" />
              Skills &amp; pathways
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
                src={pathwaysHero}
                alt="AI and coding pathway visual from the Certily PDF"
                className="aspect-[480/285] w-full rounded-[24px] object-cover"
              />
            </div>
            <div className="absolute -bottom-5 left-5 rounded-2xl bg-white px-4 py-3 shadow-xl">
              <p className="text-xs font-bold text-[#0D0C1D]">5 certificates + badge</p>
              <p className="mt-0.5 text-[11px] text-[#5A5872]">For a full category pathway</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#E4E2F0] bg-[#121032] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-2 gap-x-5 gap-y-3 py-5 sm:grid-cols-5">
          {[
            ["6", "age groups"],
            ["30", "skill certifications"],
            ["20 h", "each, live + project"],
            ["✓", "Certificate via Certifier"],
            ["♥", "Personalised Tutor"],
          ].map(([value, label]) => (
            <div key={label} className="flex items-center justify-center gap-2">
              <span
                className={`font-display text-xl font-extrabold ${
                  label === "age groups"
                    ? "text-[#FF6B4A]"
                    : label === "skill certifications"
                      ? "text-[#FDB92F]"
                      : label === "each, live + project"
                        ? "text-[#14B8A6]"
                        : "text-[#C9B5FF]"
                }`}
              >
                {value}
              </span>
              <p className="text-[11px] font-bold sm:text-xs">{label}</p>
            </div>
          ))}
          </div>
          <div className="flex flex-col items-center gap-3 border-t border-white/10 py-4 sm:flex-row">
            <p className="shrink-0 text-[10px] font-bold uppercase tracking-[0.16em] text-white/60">
              The 6 age groups
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {JOURNEY.map((stage) => (
                <span
                  key={stage.id}
                  className="rounded-full px-4 py-2 text-[11px] font-bold"
                  style={{
                    backgroundColor: stage.id === "professional" ? "transparent" : stage.color,
                    color: stage.text,
                    border: stage.id === "professional" ? `1px solid ${stage.color}` : undefined,
                  }}
                >
                  {stage.id === "college" ? "College & Universities" : stage.label}
                </span>
              ))}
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
        <div className="mt-10 grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {JOURNEY.map((stage, index) => (
            <div
              key={stage.id}
              className="relative rounded-[24px] p-5 pt-14"
              style={{
                backgroundColor: stage.color,
                color: stage.text,
                minHeight: `${200 + index * 22}px`,
              }}
            >
              <img
                src={PATHWAY_PHOTOS[stage.id]}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute -top-5 left-4 h-12 w-12 rounded-full border-2 border-white object-cover shadow-md"
              />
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
          <div className="mt-10 grid gap-6">
            {PATHWAY_CARDS.map((pathway) => (
              <PathwayCardView key={pathway.id} pathway={pathway} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-[28px] border border-[#E4E2F0] bg-white p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#5B4CF5]">
              Full category pathway
            </p>
            <h2 className="mt-5 font-display text-2xl font-extrabold">
              Five certificates plus a category completion badge
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5A5872]">
              Complete all five certifications in one category to earn every certificate, issued separately via Certifier, and the category completion badge.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <div className="flex h-24 w-24 items-center justify-center rounded-full border-[9px] border-[#FF4D9D] text-center text-[11px] font-bold uppercase leading-tight text-[#5B4CF5]">
                Category
                <br />
                badge
              </div>
              <span className="rounded-lg border border-[#F1C96B] bg-[#FFF7D6] px-3 py-1.5 text-[10px] font-bold uppercase text-[#8A5A00]">
                Badge artwork TBC
              </span>
            </div>
          </article>
          <article className="rounded-[28px] bg-[#121032] p-6 text-white sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/60">Cross-category progression</p>
            <h2 className="mt-3 font-display text-2xl font-extrabold">
              Mixed ages or changing goals?
            </h2>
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
        <div className="mx-auto grid max-w-5xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.35fr_1fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#5B4CF5]">FAQ</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold">Pathway questions</h2>
            <img
              src={tutorRobot}
              alt="Certily personalised tutor"
              loading="lazy"
              decoding="async"
              className="mt-8 h-56 w-56 object-contain"
            />
          </div>
          <div className="grid gap-3">
            {[
              ["Do we have to complete a whole pathway?", "No. Stop after any certificate."],
              [
                "Can a learner skip ahead?",
                "Prerequisites are listed on each certification. Cross-category plans use a diagnostic placement.",
              ],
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
