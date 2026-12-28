import { useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Award, Check, ChevronDown, ChevronRight, Sparkles } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { useAddToPath } from "@/hooks/use-add-to-path";
import type { CertificationPageData } from "@/lib/certification-pages";
import {
  ASSESSMENT_RUBRIC,
  CERTIFICATE_REQUIREMENTS,
  LEARNING_WEEKS,
  type AgeCert,
} from "@/lib/certily";
import { findCourseByIdOrCode, type CourseDetails } from "@/lib/courses";
import { useCurrency } from "@/lib/CurrencyContext";
import { breadcrumbJsonLd, courseJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

const INCLUDED = [
  "20 hours over 6 weeks",
  "18 live 45-minute classes + 30-min clinic",
  "4 h self-paced · 2 h project",
  "Personalised Tutor support",
  "Certificate issued via Certifier",
];

const SCHEDULE_HEADINGS = [
  "Week",
  "Live classes",
  "Facilitated focus",
  "Self-paced focus",
  "Project checkpoint",
];

const SCHEDULE = [
  [
    "Week 1",
    "Classes 1–3",
    "Orientation, diagnostic, core concepts and demonstration",
    "Watch/read, glossary and low-stakes quiz",
    "Choose problem/creative brief; start idea",
  ],
  [
    "Week 2",
    "Classes 4–6",
    "Guided lab, coding/data/design practice",
    "Practice exercise and extension",
    "Draft artefact or notebook checkpoint",
  ],
  [
    "Week 3",
    "Classes 7–9 + clinic",
    "Build, troubleshoot, feedback and milestone clinic",
    "Independent practice and source review",
    "Test plan, risk/safety check or peer feedback",
  ],
  [
    "Week 4",
    "Classes 10–12",
    "Applied studio and deeper skill development",
    "Reinforcement quiz and targeted practice",
    "Revision and evidence collection",
  ],
  [
    "Week 5",
    "Classes 13–15",
    "User/model testing, critique and responsible-use review",
    "Portfolio packaging and reflection",
    "Near-final artefact and documentation",
  ],
  [
    "Week 6",
    "Classes 16–18",
    "Final studio, presentations, defence and next-pathway advising",
    "Final review and feedback response",
    "Submit final project/capstone + reflection",
  ],
];

const TUTOR_POINTS = [
  "Support matched to each learner’s pace and progress",
  "Help with practice, questions and project work between classes",
  "Keeps learners on track towards their certificate",
];

const withFullStop = (text: string) => (text.endsWith(".") ? text : `${text}.`);
const withoutFullStop = (text: string) => text.replace(/\.$/, "");

function faqsFor(cert: AgeCert) {
  return [
    ["What are the prerequisites?", withFullStop(cert.prerequisites)],
    ["Who is it for?", withFullStop(cert.forWho)],
    [
      "How long are the classes?",
      "45 minutes, three times a week for six weeks, plus one 30-minute milestone clinic.",
    ],
    ["What does the learner produce?", withFullStop(cert.evidence)],
    [
      "Who issues the certificate?",
      "Once the pass requirements are met, the certificate is issued via Certifier as a verifiable digital credential.",
    ],
    [
      "Is there extra help between classes?",
      "Yes. A Personalised Tutor gives guidance that adapts to each learner’s pace.",
    ],
  ];
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--cert-ink)]">
      {children}
    </p>
  );
}

function SiblingCard({ cert, categoryName }: { cert: AgeCert; categoryName: string }) {
  const course = findCourseByIdOrCode(cert.code);
  if (!course) return null;
  return (
    <Link
      to="/course/$courseId"
      params={{ courseId: course.id }}
      className="group overflow-hidden rounded-2xl border border-[#ECE8F8] bg-white transition hover:-translate-y-1 hover:shadow-[0_16px_30px_-18px_rgba(15,21,51,.35)]"
    >
      <img src={course.image} alt="" loading="lazy" className="h-36 w-full object-cover" />
      <div className="p-5">
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--cert-ink)]">
          {categoryName} · {cert.code}
        </p>
        <h3 className="mt-2 font-display text-lg font-extrabold leading-snug text-[#0D0C1D]">
          {cert.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#5A5872]">{cert.purpose}</p>
        <p className="mt-3 text-xs font-semibold text-[#5A5872]">
          20 h · 6 weeks · Prereq: {cert.prerequisites}
        </p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[var(--cert-ink)]">
          View certification <ChevronRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}

export function CertificationPage({
  course,
  data,
}: {
  course: CourseDetails;
  data: CertificationPageData;
}) {
  const { cert, category, siblings, stage } = data;
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { formatPrice } = useCurrency();
  const addToPath = useAddToPath(course);
  const categoryName = category.eyebrow;
  const theme = {
    "--cert-accent": category.accent,
    "--cert-ink": category.ink,
    "--cert-tint": category.tint,
    "--cert-line": category.line,
  } as CSSProperties;

  return (
    <div className="min-h-screen bg-white text-[#0D0C1D]" style={theme}>
      <JsonLd
        data={[
          courseJsonLd({
            title: course.title,
            description: course.description,
            id: course.id,
            image: course.image,
            hours: course.hours,
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Learning Pathways", path: "/learning" },
            { name: course.title, path: `/course/${course.id}` },
          ]),
        ]}
      />

      <section className="bg-[var(--cert-tint)] pt-28">
        <div className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 sm:pb-16">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#5A5872]"
          >
            <Link to="/" className="hover:text-[var(--cert-ink)]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              to="/learning"
              search={{ stage: category.stage }}
              hash="courses-section"
              className="hover:text-[var(--cert-ink)]"
            >
              {categoryName}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-[#0D0C1D]">
              {cert.code} {cert.title}
            </span>
          </nav>

          <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
            <div>
              <SectionLabel>
                Skill-based · {categoryName} · {cert.code}
              </SectionLabel>
              <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                {cert.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#5A5872] sm:text-lg">
                {cert.purpose}
              </p>
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold text-[#3E3B52]">
                <span>{cert.forWho}</span>
                <span>20 hours</span>
                <span>6 weeks</span>
                <span>Prereq: {cert.prerequisites}</span>
              </div>
            </div>

            <aside className="rounded-3xl border border-[var(--cert-line)] bg-white p-6 shadow-[0_24px_60px_-34px_rgba(15,21,51,.45)]">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--cert-ink)]">
                {categoryName} · {cert.code}
              </p>
              <div className="mt-3 flex items-baseline gap-2">
                <p className="font-display text-3xl font-extrabold">
                  {formatPrice(course.price)}
                  <span className="text-base font-bold text-[var(--cert-ink)]">/month</span>
                </p>
                {course.originalPrice ? (
                  <p className="text-sm text-[#777187] line-through">
                    {formatPrice(course.originalPrice)}/mo
                  </p>
                ) : null}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#5A5872]">
                Single certificate · also in bundles and the {categoryName} pathway
              </p>
              <ul className="mt-5 space-y-3 text-sm text-[#3E3B52]">
                {INCLUDED.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--cert-ink)]" />
                    {item}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={addToPath}
                className="mt-6 h-12 w-full rounded-full bg-[var(--cert-ink)] text-sm font-bold text-white transition hover:opacity-90"
              >
                Add {cert.code} to my path
              </button>
            </aside>
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-3 rounded-2xl bg-white px-5 py-4 text-sm font-semibold text-[#3E3B52] shadow-[0_12px_30px_-24px_rgba(15,21,51,.4)]">
            <Award className="h-5 w-5 text-[var(--cert-ink)]" />
            Certificate via Certifier
            <span className="text-[#6D687C]">Verifiable digital credential</span>
          </div>
        </div>
      </section>

      <div className="bg-[#0D0C1D] px-4 py-5 text-center text-xs font-semibold tracking-wide text-white">
        6 age groups · 30 skill certifications · 20 h each, live + project →
        <span className="ml-2 text-[var(--cert-line)]">
          ✓ Certificate via Certifier + ♥ Personalised Tutor
        </span>
      </div>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <SectionLabel>Skills you’ll build</SectionLabel>
        <h2 className="mt-3 max-w-3xl font-display text-3xl font-extrabold leading-tight sm:text-4xl">
          What {cert.code} covers
        </h2>
        <div className="mt-8 flex flex-wrap gap-3">
          {cert.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-[var(--cert-tint)] px-5 py-2.5 text-sm font-bold text-[var(--cert-ink)]"
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cert.modules.map((title, index) => (
            <article key={title} className="rounded-2xl border border-[#ECE8F8] p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--cert-ink)]">
                Module {index + 1} · 5 h
              </p>
              <h3 className="mt-3 font-display text-lg font-extrabold leading-snug">{title}</h3>
              <span className="mt-5 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--cert-tint)] text-xs font-bold text-[var(--cert-ink)]">
                {index + 1}
              </span>
            </article>
          ))}
        </div>

        {cert.outcomes ? (
          <div className="mt-10 rounded-2xl bg-[#F7F5FF] p-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#6D687C]">
              Learning outcomes
            </p>
            <p className="mt-2 max-w-3xl text-base leading-relaxed text-[#3E3B52]">
              {cert.outcomes}
            </p>
          </div>
        ) : null}
      </section>

      <section className="bg-[#F7F5FF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionLabel>Week by week</SectionLabel>
          <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">Your six weeks</h2>
          <p className="mt-3 text-[#5A5872]">
            Every Certcia certification follows the same six-week rhythm.
          </p>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {LEARNING_WEEKS.map((week, index) => (
              <article key={week.week} className="rounded-2xl bg-white p-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--cert-ink)] text-sm font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-4 font-display text-base font-extrabold">{week.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5A5872]">{week.body}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-[#E8E3F5] bg-white">
            <table className="w-full min-w-[940px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#0D0C1D] text-white">
                  {SCHEDULE_HEADINGS.map((heading) => (
                    <th
                      key={heading}
                      scope="col"
                      className="px-4 py-3 text-xs font-bold uppercase tracking-[0.08em]"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SCHEDULE.map((row) => (
                  <tr key={row[0]} className="border-b border-[#ECE8F8] last:border-0">
                    {row.map((cell, index) => (
                      <td
                        key={cell}
                        className={cn(
                          "px-4 py-3 leading-relaxed",
                          index === 0 ? "font-bold text-[var(--cert-ink)]" : "text-[#4F4D66]",
                        )}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <SectionLabel>How {cert.code} is assessed</SectionLabel>
            <h2 className="mt-3 font-display text-3xl font-extrabold">
              Clear evidence, common rubric
            </h2>
            <p className="mt-3 text-[#5A5872]">
              Assessment evidence: {withoutFullStop(cert.evidence)}.
            </p>
            <div className="mt-8 space-y-4">
              {ASSESSMENT_RUBRIC.map(({ area, weight }) => (
                <div key={area}>
                  <div className="flex justify-between text-sm font-semibold">
                    <span>{area}</span>
                    <span>{weight}</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#EEEAF8]">
                    <div
                      className="h-full rounded-full bg-[var(--cert-accent)]"
                      style={{ width: weight }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-[#0D0C1D] p-7 text-white sm:p-9">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--cert-line)]">
              Certificate of achievement · Sample
            </p>
            <div className="mt-6 rounded-2xl border border-white/15 bg-white p-6 text-[#0D0C1D]">
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-[var(--cert-ink)] font-display text-lg font-black text-white">
                  C
                </span>
                <span className="font-display font-extrabold">Certcia</span>
                <span className="ml-auto text-[9px] font-bold uppercase tracking-[0.12em] text-[#6D687C]">
                  Issued via Certifier
                </span>
              </div>
              <p className="mt-8 text-xs font-bold uppercase tracking-[0.12em] text-[#6D687C]">
                Certificate of achievement
              </p>
              <p className="mt-5 text-sm text-[#6D687C]">[Learner name]</p>
              <p className="mt-2 text-sm leading-relaxed">
                has successfully completed the 20-hour skill certification
              </p>
              <p className="mt-4 font-display text-lg font-extrabold">
                {cert.code} · {cert.title}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#6D687C]">
                {categoryName} · 14 h live · 4 h self-paced · 2 h project · rubric ≥ 70% ·
                responsible-use check ✓
              </p>
            </div>
            <p className="mt-5 text-xs leading-relaxed text-white/65">
              Sample certificate. Issued via Certifier as a verifiable digital credential learners
              can share.
            </p>
          </div>
        </div>

        <div className="mt-14 rounded-3xl bg-[var(--cert-tint)] p-7 sm:p-9">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--cert-ink)]">
            Four steps to the certificate
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CERTIFICATE_REQUIREMENTS.map((item, index) => (
              <div key={item.number} className="flex gap-3 rounded-2xl bg-white p-4">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--cert-ink)] text-xs font-bold text-white">
                  {index + 1}
                </span>
                <div>
                  <p className="text-sm font-semibold leading-snug">{item.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5A5872]">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0D0C1D] py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--cert-line)]">
              Personalised Tutor
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight">
              Guidance that adapts to every learner’s pace
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              Alongside live classes, each learner gets a Personalised Tutor: guidance and support
              that adapts to their pace, helping them practise, get unstuck and keep moving towards
              their project and certificate.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {TUTOR_POINTS.map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <Sparkles className="h-5 w-5 text-[var(--cert-line)]" />
                <p className="mt-4 text-sm leading-relaxed text-white/80">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <SectionLabel>More in {categoryName}</SectionLabel>
        <h2 className="mt-3 font-display text-3xl font-extrabold">
          The other {categoryName} certifications
        </h2>
        <p className="mt-3 text-sm text-[#5A5872]">Recommended order: {stage.recommendedOrder}.</p>
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {siblings.map((sibling) => (
            <SiblingCard key={sibling.code} cert={sibling} categoryName={categoryName} />
          ))}
        </div>
      </section>

      <section className="bg-[#F7F5FF] py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="mt-3 font-display text-3xl font-extrabold">About {cert.code}</h2>
          <div className="mt-8 divide-y divide-[#E5E0F3] rounded-2xl bg-white px-5">
            {faqsFor(cert).map(([question, answer], index) => {
              const open = openFaq === index;
              return (
                <div key={question}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : index)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="font-semibold">{question}</span>
                    <ChevronDown
                      className={cn("h-5 w-5 shrink-0 transition", open && "rotate-180")}
                    />
                  </button>
                  {open ? (
                    <p className="pb-5 text-sm leading-relaxed text-[#5A5872]">{answer}</p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-[#5B4CF5] via-[#A23CFF] to-[#FF6B4A] p-7 text-white sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/85">
              Ready for the next step?
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
              Explore {stage.next.title}
            </h2>
            <p className="mt-2 text-sm text-white/90">
              When a learner outgrows {categoryName}, {stage.next.title} is the next step.
            </p>
          </div>
          <Link
            to="/learning"
            search={{ stage: stage.next.stage }}
            hash="courses-section"
            className="inline-flex h-11 shrink-0 items-center rounded-full bg-white px-6 text-sm font-bold text-[#0D0C1D]"
          >
            Explore {stage.next.title}
          </Link>
        </div>
      </section>
    </div>
  );
}
