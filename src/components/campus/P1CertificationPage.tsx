import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Award, Check, ChevronDown, ChevronRight, Clock, Sparkles } from "lucide-react";
import type { CourseDetails } from "@/lib/courses";
import { findCourseByIdOrCode } from "@/lib/courses";
import { cn } from "@/lib/utils";

const modules = [
  {
    code: "Module 1 · 5 h",
    title: "Stories, songs and patterns",
  },
  {
    code: "Module 2 · 5 h",
    title: "Unplugged algorithms and sorting",
  },
  {
    code: "Module 3 · 5 h",
    title: "Inputs, outputs and cause/effect",
  },
  {
    code: "Module 4 · 5 h",
    title: "Team challenge and reflection",
  },
];

const weekRows = [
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
] as const;

const faqs = [
  ["What are the prerequisites?", "None."],
  ["Who is it for?", "Nursery–K-2."],
  [
    "How long are the classes?",
    "45 minutes, three times a week for six weeks, plus one 30-minute milestone clinic.",
  ],
  ["What does the learner produce?", "Picture algorithm, sorting task, oral explanation."],
  [
    "Who issues the certificate?",
    "Once the pass requirements are met, the certificate is issued via Certifier as a verifiable digital credential.",
  ],
  [
    "Is there extra help between classes?",
    "Yes. A Personalised Tutor gives guidance that adapts to each learner’s pace. Format details: TBC.",
  ],
] as const;

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF6B4A]">{children}</p>
  );
}

function MoreCourseCard({ code }: { code: string }) {
  const course = findCourseByIdOrCode(code);
  if (!course) return null;
  return (
    <Link
      to="/course/$courseId"
      params={{ courseId: course.id }}
      className="group overflow-hidden rounded-2xl border border-[#ECE8F8] bg-white transition hover:-translate-y-1 hover:shadow-[0_16px_30px_-18px_rgba(15,21,51,.35)]"
    >
      <img src={course.image} alt="" className="h-36 w-full object-cover" />
      <div className="p-5">
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#FF6B4A]">
          Pre-elementary · {course.code}
        </p>
        <h3 className="mt-2 font-display text-lg font-extrabold leading-snug text-[#0D0C1D]">
          {course.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#5A5872]">{course.description}</p>
        <p className="mt-3 text-xs font-semibold text-[#5A5872]">
          20 h · 6 weeks · Prereq: {course.prerequisite}
        </p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#FF6B4A]">
          View certification <ChevronRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}

export function P1CertificationPage({ course }: { course: CourseDetails }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-white text-[#0D0C1D]">
      <section className="bg-[#FFF8F5] pt-28">
        <div className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 sm:pb-16">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#6D687C]">
            <Link to="/learning" className="hover:text-[#FF6B4A]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              to="/learning"
              search={{ stage: "pre-elementary" }}
              hash="courses-section"
              className="hover:text-[#FF6B4A]"
            >
              Pre-elementary
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-[#0D0C1D]">P1 Playful Algorithms and Patterns</span>
          </div>

          <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF6B4A]">
                Skill-based · Pre-elementary · P1
              </p>
              <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                Playful Algorithms and Patterns
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#5A5872] sm:text-lg">
                Sequencing, patterns and instructions, learnt through stories, songs and team play.
                No screens needed to start.
              </p>
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold text-[#3E3B52]">
                <span>Nursery–K-2</span>
                <span>20 hours</span>
                <span>6 weeks</span>
                <span>Prereq: None</span>
              </div>
            </div>

            <aside className="rounded-3xl border border-[#F1DDD6] bg-white p-6 shadow-[0_24px_60px_-34px_rgba(111,45,20,.45)]">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#FF6B4A]">
                Pre-elementary · P1
              </p>
              <p className="mt-3 font-display text-2xl font-extrabold">PRICE PLACEHOLDER</p>
              <p className="mt-1 text-xs leading-relaxed text-[#5A5872]">
                Single certificate · also in bundles and the Pre-elementary pathway
              </p>
              <ul className="mt-5 space-y-3 text-sm text-[#3E3B52]">
                {[
                  "20 hours over 6 weeks",
                  "18 live 45-minute classes + 30-min clinic",
                  "4 h self-paced · 2 h project",
                  "Personalised Tutor support",
                  "Certificate issued via Certifier",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B4A]" />
                    {item}
                  </li>
                ))}
              </ul>
              <button className="mt-6 h-12 w-full rounded-full bg-[#FF6B4A] text-sm font-bold text-white transition hover:bg-[#E85B3D]">
                Enrol in P1
              </button>
              <p className="mt-3 text-xs text-[#777187]">
                Next cohort: PLACEHOLDER · Outline PDF: TBC
              </p>
            </aside>
          </div>

          <div className="mt-14 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 text-sm font-semibold text-[#3E3B52] shadow-[0_12px_30px_-24px_rgba(15,21,51,.4)]">
            <Award className="h-5 w-5 text-[#FF6B4A]" />
            Certificate via Certifier
            <span className="text-[#8A8498]">Verifiable digital credential</span>
          </div>
        </div>
      </section>

      <div className="bg-[#0D0C1D] py-5 text-center text-xs font-semibold tracking-wide text-white">
        6 age groups · 30 skill certifications · 20 h each, live + project →
        <span className="ml-2 text-[#FF9A82]">
          ✓ Certificate via Certifier + ♥ Personalised Tutor
        </span>
      </div>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <SectionLabel>Skills you’ll build</SectionLabel>
        <h2 className="mt-3 max-w-3xl font-display text-3xl font-extrabold leading-tight sm:text-4xl">
          Build sequencing, patterns and instructions through play
        </h2>
        <div className="mt-8 flex flex-wrap gap-3">
          {["Early-years reasoning", "Computational thinking", "Digital readiness"].map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-[#FFF0EB] px-5 py-2.5 text-sm font-bold text-[#A63C25]"
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((item, index) => (
            <article key={item.code} className="rounded-2xl border border-[#ECE8F8] p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#FF6B4A]">
                {item.code}
              </p>
              <h3 className="mt-3 font-display text-lg font-extrabold leading-snug">
                {item.title}
              </h3>
              <span className="mt-5 flex h-8 w-8 items-center justify-center rounded-full bg-[#FFF0EB] text-xs font-bold text-[#A63C25]">
                {index + 1}
              </span>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-2xl bg-[#F7F5FF] p-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#6D687C]">
            Learning outcomes
          </p>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-[#3E3B52]">
            Sequence instructions; identify patterns; explain input/output; collaborate.
          </p>
        </div>
      </section>

      <section className="bg-[#F7F5FF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionLabel>Week by week</SectionLabel>
          <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">Your six weeks</h2>
          <p className="mt-3 text-[#5A5872]">
            Every Certily certification follows the same six-week rhythm.
          </p>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {[
              ["1", "Orientation", "Diagnostic, core concepts and demonstration"],
              ["2", "Guided lab", "Coding, data or design practice"],
              ["3", "Build + clinic", "Troubleshoot, get feedback and attend the clinic"],
              ["4", "Applied studio", "Deeper skills, revision and evidence"],
              ["5", "Test & review", "User/model testing and responsible-use review"],
              ["6", "Present", "Final studio, presentations or defence"],
            ].map(([number, title, body]) => (
              <article key={number} className="rounded-2xl bg-white p-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF6B4A] text-sm font-bold text-white">
                  {number}
                </span>
                <h3 className="mt-4 font-display text-base font-extrabold">{title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5A5872]">{body}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-[#E8E3F5] bg-white">
            <table className="w-full min-w-[940px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#0D0C1D] text-white">
                  {[
                    "Week",
                    "Live classes",
                    "Facilitated focus",
                    "Self-paced focus",
                    "Project checkpoint",
                  ].map((head) => (
                    <th
                      key={head}
                      className="px-4 py-3 text-xs font-bold uppercase tracking-[0.08em]"
                    >
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {weekRows.map((row) => (
                  <tr key={row[0]} className="border-b border-[#ECE8F8] last:border-0">
                    {row.map((cell, i) => (
                      <td
                        key={i}
                        className={cn(
                          "px-4 py-3 leading-relaxed",
                          i === 0 ? "font-bold text-[#FF6B4A]" : "text-[#4F4D66]",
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
            <SectionLabel>How P1 is assessed</SectionLabel>
            <h2 className="mt-3 font-display text-3xl font-extrabold">
              Clear evidence, common rubric
            </h2>
            <p className="mt-3 text-[#5A5872]">
              Assessment evidence: picture algorithm, sorting task, oral explanation.
            </p>
            <div className="mt-8 space-y-4">
              {[
                ["Conceptual understanding", "25%"],
                ["Application / technical skill", "30%"],
                ["Responsible practice", "20%"],
                ["Communication / collaboration", "15%"],
                ["Process / reflection", "10%"],
              ].map(([label, value]) => (
                <div key={label}>
                  <div className="flex justify-between text-sm font-semibold">
                    <span>{label}</span>
                    <span>{value}</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#EEEAF8]">
                    <div className="h-full rounded-full bg-[#FF6B4A]" style={{ width: value }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-[#0D0C1D] p-7 text-white sm:p-9">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#FF9A82]">
              Certificate of achievement · Sample
            </p>
            <div className="mt-6 rounded-2xl border border-white/15 bg-white p-6 text-[#0D0C1D]">
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#FF6B4A] font-display text-lg font-black text-white">
                  C
                </span>
                <span className="font-display font-extrabold">Certily</span>
                <span className="ml-auto text-[9px] font-bold uppercase tracking-[0.12em] text-[#777187]">
                  Issued via
                </span>
              </div>
              <p className="mt-8 text-xs font-bold uppercase tracking-[0.12em] text-[#777187]">
                Certificate of achievement
              </p>
              <p className="mt-5 text-sm text-[#777187]">[Learner name]</p>
              <p className="mt-2 text-sm leading-relaxed">
                has successfully completed the 20-hour skill certification
              </p>
              <p className="mt-4 font-display text-lg font-extrabold">
                P1 · Playful Algorithms and Patterns
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#777187]">
                Pre-elementary · 14 h live · 4 h self-paced · 2 h project · rubric ≥ 70% ·
                responsible-use check ✓
              </p>
            </div>
            <p className="mt-5 text-xs leading-relaxed text-white/65">
              Sample certificate. Issued via Certifier as a verifiable digital credential learners
              can share.
            </p>
          </div>
        </div>

        <div className="mt-14 rounded-3xl bg-[#FFF0EB] p-7 sm:p-9">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#A63C25]">
            Four steps to the certificate
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Complete the required learning",
              "Submit the project artefact",
              "Meet the rubric threshold (70% recommended)",
              "Complete the responsible-use check",
            ].map((item, index) => (
              <div key={item} className="flex gap-3 rounded-2xl bg-white p-4">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#FF6B4A] text-xs font-bold text-white">
                  {index + 1}
                </span>
                <p className="text-sm font-semibold leading-snug">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0D0C1D] py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF9A82]">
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
            {[
              "Support matched to each learner’s pace and progress",
              "Help with practice, questions and project work between classes",
              "Keeps learners on track towards their certificate",
            ].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <Sparkles className="h-5 w-5 text-[#FF9A82]" />
                <p className="mt-4 text-sm leading-relaxed text-white/80">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <SectionLabel>More in Pre-elementary</SectionLabel>
        <h2 className="mt-3 font-display text-3xl font-extrabold">
          The other Pre-elementary certifications
        </h2>
        <p className="mt-3 text-sm text-[#5A5872]">
          Recommended order: P1 → choose P2/P3 → choose P4/P5.
        </p>
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {["P2", "P3", "P4", "P5"].map((code) => (
            <MoreCourseCard key={code} code={code} />
          ))}
        </div>
      </section>

      <section className="bg-[#F7F5FF] py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="mt-3 font-display text-3xl font-extrabold">About P1</h2>
          <div className="mt-8 divide-y divide-[#E5E0F3] rounded-2xl bg-white px-5">
            {faqs.map(([question, answer], index) => {
              const open = openFaq === index;
              return (
                <div key={question}>
                  <button
                    type="button"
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
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/75">
              Ready for the next step?
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
              Explore Elementary
            </h2>
            <p className="mt-2 text-sm text-white/80">
              When a learner outgrows Pre-elementary, Elementary is the next step.
            </p>
          </div>
          <Link
            to="/learning"
            search={{ stage: "elementary" }}
            hash="courses-section"
            className="inline-flex h-11 items-center rounded-full bg-white px-6 text-sm font-bold text-[#0D0C1D]"
          >
            Explore Elementary
          </Link>
        </div>
      </section>
    </div>
  );
}
