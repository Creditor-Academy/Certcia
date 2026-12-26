import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  CalendarDays,
  Check,
  FileCheck2,
  Globe2,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import annualAcademyPassPhoto from "@/assets/certily/annual-academy-pass.webp";
import frameworksPhoto from "@/assets/certily/frameworks-photo.webp";
import organisationCardPhoto from "@/assets/certily/organisation-card.webp";
import schoolCardPhoto from "@/assets/certily/school-card.webp";
import schoolHeroTeamPhoto from "@/assets/certily/school-hero-team.webp";
import schoolHeroWorkshopPhoto from "@/assets/certily/school-hero-workshop.webp";
import { Reveal } from "@/components/campus/Reveal";

const SCHOOL_FEATURES = [
  "25 school-age certifications across Pre-elementary to High School",
  "Board crosswalk covering CSTA/AI4K12, England Computing, CBSE, IB, Cambridge, Pearson Edexcel, AP, DigComp, Australia and UNESCO AI (coverage, not equivalency)",
  "Portfolio and capstone evidence that supports IB/AP-style performance evidence",
  "P10 to upskill your own teachers",
] as const;

const ORGANISATION_FEATURES = [
  "Use-case canvas",
  "Prompt library",
  "Deployable workflow and SOP",
  "PRD and risk register",
] as const;

const AGE_GROUPS = [
  "Pre-elementary",
  "Elementary",
  "Middle School",
  "High School",
  "College & Universities",
  "Professional",
] as const;

const PARTNERSHIP_STEPS = [
  {
    title: "Discovery call",
    copy: "Understand your learners and goals",
  },
  {
    title: "Map",
    copy: "Match your board or organisational goals",
  },
  {
    title: "Choose",
    copy: "Certifications and cohorts",
  },
  {
    title: "Deliver",
    copy: "Live classes, projects, Personalised Tutor",
  },
  {
    title: "Certify & report",
    copy: "Certificates via Certifier and a completion report",
  },
] as const;

export function SchoolsOrganisationsPage() {
  return (
    <main className="overflow-x-clip bg-white">
      <section className="relative overflow-hidden bg-[#F6F5FF] pt-[4.5rem]">
        <div className="pointer-events-none absolute -left-28 top-20 h-80 w-80 rounded-full bg-[#5B4CF5]/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#E8457A]/8 blur-3xl" />

        <div className="relative mx-auto max-w-[94rem] px-4 pb-14 pt-8 sm:px-6 sm:pb-20 sm:pt-10 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 text-[13px] font-medium text-[#5A607A]">
            <Link to="/" className="transition-colors hover:text-[#5B4CF5]">
              Home
            </Link>
            <span className="mx-2 text-[#A4A6B5]">›</span>
            <span className="font-semibold text-[#0F1533]">Schools & organisations</span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#F7B64A] px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#0F1533]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Skill-based
                </span>
                <span className="rounded-full border border-[#DAD8EC] bg-white/70 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#5A607A]">
                  Schools & organisations
                </span>
              </div>

              <h1 className="mt-5 max-w-2xl font-display text-[2.65rem] font-extrabold leading-[1.06] tracking-[-0.045em] text-[#0F1533] sm:text-5xl lg:text-[3.55rem]">
                AI and coding programmes for schools and organisations
              </h1>
              <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-[#5A607A] sm:text-base">
                Plan certifications for whole cohorts with an Annual Academy Pass, map them to your
                board, and train your own staff with our educator certificate.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-4">
                {[
                  ["Annual Academy Pass", "Planned year"],
                  ["25 school-age certifications", "Pre-elementary to High School"],
                  ["10-framework crosswalk", "Coverage, not equivalency"],
                  ["Team pathways", "Professional programmes"],
                ].map(([title, copy]) => (
                  <div key={title} className="border-b border-[#D9D7E8] py-3">
                    <p className="font-display text-[13px] font-extrabold leading-snug text-[#0F1533]">
                      {title}
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-[#5A607A]">{copy}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to="/contact"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#5B4CF5] px-6 text-sm font-bold text-white shadow-[0_10px_24px_-12px_rgba(91,76,245,0.7)] transition-colors hover:bg-[#4A3BE0]"
                >
                  Talk to our team
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/packages"
                  className="inline-flex h-11 items-center rounded-full border border-[#D4D2E8] bg-white px-5 text-sm font-semibold text-[#0F1533] transition-colors hover:border-[#5B4CF5]/40 hover:text-[#5B4CF5]"
                >
                  See packages
                </Link>
              </div>
            </div>

            <div className="mx-auto w-full max-w-[640px]">
              <div className="relative">
                <div className="overflow-hidden rounded-[2rem] border border-white/80 bg-white p-2 shadow-[0_28px_70px_-30px_rgba(15,21,51,0.55)]">
                  <img
                    src={frameworksPhoto}
                    alt="Students collaborating around laptops in a school library"
                    className="h-[340px] w-full rounded-[1.55rem] object-cover sm:h-[430px]"
                  />
                </div>

                <div className="absolute -left-4 top-7 rounded-2xl border border-white/80 bg-white/95 p-4 shadow-[0_18px_45px_-24px_rgba(15,21,51,0.45)] backdrop-blur sm:-left-8 sm:w-[290px] sm:p-5">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#5B4CF5] text-white">
                      <Globe2 className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#5B4CF5]">
                        Board crosswalk
                      </p>
                      <p className="mt-1 font-display text-sm font-bold text-[#0F1533]">
                        Coverage, not equivalency
                      </p>
                    </div>
                  </div>
                </div>

                <div className="absolute -right-3 top-5 hidden w-[190px] overflow-hidden rounded-2xl border border-white/80 bg-white p-2 shadow-[0_18px_45px_-24px_rgba(15,21,51,0.45)] sm:block">
                  <img
                    src={schoolHeroTeamPhoto}
                    alt="A team planning an AI project"
                    className="h-[112px] w-full rounded-xl object-cover"
                  />
                </div>

                <div className="absolute -bottom-8 left-3 hidden w-[170px] overflow-hidden rounded-2xl border border-white/80 bg-white p-2 shadow-[0_18px_45px_-24px_rgba(15,21,51,0.45)] sm:block">
                  <img
                    src={schoolHeroWorkshopPhoto}
                    alt="Students reviewing a workshop plan"
                    className="h-[130px] w-full rounded-xl object-cover"
                  />
                </div>
              </div>

              <div className="mt-14 rounded-3xl border border-[#DEDCEC] bg-white/90 p-5 shadow-[0_18px_45px_-28px_rgba(15,21,51,0.45)] sm:p-6">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#5B4CF5]">
                  The 6 age groups
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {AGE_GROUPS.map((age) => (
                    <span
                      key={age}
                      className="rounded-full border border-[#DEDCEC] bg-[#F6F5FF] px-3 py-1 text-[10px] font-bold text-[#0F1533]"
                    >
                      {age}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0F1533] px-4 py-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-[13px] font-bold text-white">
              <span>
                <strong className="mr-2 text-xl text-[#FF8A65]">6</strong> age groups
              </span>
              <span>
                <strong className="mr-2 text-xl text-[#F8C34B]">30</strong> skill certifications
              </span>
              <span>
                <strong className="mr-2 text-xl text-[#4DDBC3]">20 h</strong> each, live + project
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-5 text-[12px] font-bold text-white">
              <span>✓ Certificate via Certifier</span>
              <span>♥ Personalised Tutor</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <article className="h-full overflow-hidden rounded-[2rem] border border-[#E3E1EF] bg-[#F8F9FE]">
                <img
                  src={schoolCardPhoto}
                  alt="Students building a robotics project"
                  className="h-[230px] w-full object-cover"
                />
                <div className="p-8 sm:p-10">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#5B4CF5]/10 text-[#5B4CF5]">
                      <Award className="h-5 w-5" />
                    </span>
                    <h2 className="font-display text-2xl font-extrabold text-[#0F1533]">
                      For schools
                    </h2>
                  </div>
                  <ul className="mt-8 grid gap-4">
                    {SCHOOL_FEATURES.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-[14px] leading-relaxed text-[#0F1533]"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#5B4CF5]/10 text-[#5B4CF5]">
                          <Check className="h-3 w-3" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-2">
                    {["Pre-elementary", "Elementary", "Middle School", "High School"].map((age) => (
                      <span
                        key={age}
                        className="rounded-full bg-[#ECEAFD] px-3 py-1 text-[11px] font-bold text-[#5B4CF5]"
                      >
                        {age}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.08}>
              <article className="h-full overflow-hidden rounded-[2rem] border border-[#E3E1EF] bg-[#0F1533] text-white">
                <img
                  src={organisationCardPhoto}
                  alt="A team reviewing an AI strategy"
                  className="h-[230px] w-full object-cover"
                />
                <div className="p-8 sm:p-10">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-[#C4B8FF]">
                      <Users className="h-5 w-5" />
                    </span>
                    <h2 className="font-display text-2xl font-extrabold">
                      For organisations and teams
                    </h2>
                  </div>
                  <p className="mt-7 text-[14px] leading-relaxed text-white/70">
                    Professional pathway: P6 AI Literacy for Business Leaders → P7 Prompt Design →
                    P8 No-Code/Low-Code Automation or P9 AI Product, Data and Risk Management.
                  </p>
                  <ul className="mt-6 grid gap-4">
                    {ORGANISATION_FEATURES.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-[14px] leading-relaxed text-white/90"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#5B4CF5]/35 text-[#C4B8FF]">
                          <Check className="h-3 w-3" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-2">
                    {["College & Universities", "Professional"].map((age) => (
                      <span
                        key={age}
                        className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[11px] font-bold text-white/80"
                      >
                        {age}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_70px_-40px_rgba(15,21,51,0.45)] lg:grid-cols-2">
              <div className="p-8 sm:p-12 lg:p-14">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#5B4CF5]/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#5B4CF5]">
                  <CalendarDays className="h-3.5 w-3.5" />
                  Annual Academy Pass
                </span>
                <h2 className="mt-6 font-display text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] text-[#0F1533] sm:text-4xl">
                  A planned year of certifications
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#5A607A]">
                  Access to a planned set of certifications during the year. Expiry, cohort access,
                  support and make-up policy are agreed per organisation.
                </p>
                <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.14em] text-[#5A607A]">
                  PLACEHOLDER: pricing on request
                </p>
                <Link
                  to="/contact"
                  className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-[#5B4CF5] px-6 text-sm font-bold text-white transition-colors hover:bg-[#4A3BE0]"
                >
                  Request a proposal
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="min-h-[360px]">
                <img
                  src={annualAcademyPassPhoto}
                  alt="A team planning certifications around a table"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#5B4CF5]">
                How a partnership works
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] text-[#0F1533] sm:text-4xl">
                Five steps from first call to completion report
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-[#E4E2F0] bg-[#E4E2F0] sm:grid-cols-2 lg:grid-cols-5">
            {PARTNERSHIP_STEPS.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.05}>
                <article className="h-full bg-white p-5">
                  <div className="flex items-center justify-between">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#5B4CF5]/10 font-mono text-[11px] font-bold text-[#5B4CF5]">
                      0{index + 1}
                    </span>
                    {index === 4 && <FileCheck2 className="h-4 w-4 text-[#5B4CF5]" />}
                  </div>
                  <h3 className="mt-5 font-display text-lg font-extrabold text-[#0F1533]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#5A607A]">{step.copy}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12}>
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#F2C46D]/50 bg-[#FFF8E8] px-5 py-4 text-[13px] leading-relaxed text-[#665A3C]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#A15C00]" />
              Coverage mapping, not a formal equivalency claim. This is a common-core coverage
              matrix. Local board examinations remain outside the Certily certificate unless
              separately approved.
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="flex flex-col gap-6 rounded-[2rem] bg-gradient-to-r from-[#5B4CF5] via-[#7B3FF2] to-[#E8457A] p-8 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-12">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/75">
                  Talk to our team
                </p>
                <h2 className="mt-3 max-w-2xl font-display text-3xl font-extrabold leading-tight">
                  Tell us about your school or organisation and we will map a plan.
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-[#5B4CF5] transition-colors hover:bg-[#F6F5FF]"
                >
                  Talk to our team
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/learning"
                  className="inline-flex h-11 items-center rounded-full border border-white/40 bg-white/10 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  Read the crosswalk
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
