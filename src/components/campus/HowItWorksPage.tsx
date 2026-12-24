import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Clock3 } from "lucide-react";
import certifierLogo from "@/assets/certily/certifier-logo.webp";
import hoursSelfPaced from "@/assets/certily/hours-self-paced.webp";
import stepChoose from "@/assets/certily/step-1-choose.webp";
import stepLive from "@/assets/certily/step-2-learn-live.webp";
import stepCertificate from "@/assets/certily/step-3-certificate.webp";
import tutorRobot from "@/assets/certily/tutor-robot.webp";
import {
  ASSESSMENT_RUBRIC,
  CERTIFICATE_REQUIREMENTS,
  HOW_IT_WORKS_PAGE,
  HOW_IT_WORKS_STEPS,
  LEARNING_MODEL,
  LEARNING_WEEKS,
} from "@/lib/certily";

const STEP_IMAGES = [stepChoose, stepLive, stepCertificate];
const MODEL_IMAGES = [stepLive, hoursSelfPaced, stepCertificate];
const WEEK_IMAGES = [stepChoose, stepLive, stepLive, stepLive, stepLive, stepCertificate];

const LEARNING_MODEL_TABLE = [
  {
    component: "Facilitator Led Core Classes",
    hours: "13.5",
    delivery: "18 live classes × 45 minutes",
    experience: "Concept teaching, guided lab, coaching, peer critique and review",
    gate: "Attendance/participation + weekly checkpoints",
  },
  {
    component: "Facilitator Milestone Clinic",
    hours: "0.5",
    delivery: "One 30-minute live/online clinic",
    experience: "Diagnostic, troubleshooting, individual feedback or capstone review",
    gate: "Milestone feedback recorded",
  },
  {
    component: "Self-Paced Learning",
    hours: "4.0",
    delivery: "LMS videos/readings, practice, quiz and reflection",
    experience: "Independent reinforcement and extension",
    gate: "Quiz/notes/practice log",
  },
  {
    component: "Project & Capstone",
    hours: "2.0",
    delivery: "Independent build plus final presentation/defence",
    experience: "Create, test, document and present a meaningful artefact",
    gate: "Final artefact + rubric + explanation/defence",
  },
];

const FAQS = [
  {
    question: "Are classes live?",
    answer: "Yes. 14 of the 20 hours are facilitator-led.",
  },
  {
    question: "What does the Personalised Tutor do?",
    answer:
      "It gives personalised guidance and support that adapts to each learner's pace. Format and access: TBC.",
  },
  {
    question: "Who issues the certificate?",
    answer:
      "Certifier issues it as a verifiable digital credential once all four requirements are met.",
  },
  {
    question: "What if my child misses a class?",
    answer: "Placeholder: make-up policy to be defined.",
  },
  {
    question: "Where do classes take place?",
    answer: "Placeholder: online / in-centre delivery to confirm.",
  },
];

export function HowItWorksPage() {
  return (
    <div className="overflow-x-hidden bg-white text-[#0D0C1D]">
      <section className="relative overflow-hidden bg-[#F7F8FC] pb-16 pt-28 sm:pb-20 lg:pt-32">
        <div className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-[#5B4CF5]/10 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E4E2F0] bg-white px-3 py-1.5 text-xs font-bold text-[#5A5872]">
              <span className="h-2 w-2 rounded-full bg-[#5B4CF5]" />
              How it works
            </div>
            <h1 className="mt-6 max-w-3xl font-display text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl xl:text-[3.8rem]">
              {HOW_IT_WORKS_PAGE.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#5A5872] sm:text-lg">
              {HOW_IT_WORKS_PAGE.body}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/learning"
                className="inline-flex h-12 items-center rounded-full bg-[#5B4CF5] px-7 text-sm font-bold text-white shadow-[0_12px_30px_-12px_rgba(91,76,245,0.6)] hover:bg-[#4A3BE8]"
              >
                Find a certification
              </Link>
              <Link
                to="/contact"
                className="inline-flex h-12 items-center rounded-full border border-[#E4E2F0] bg-white px-7 text-sm font-bold hover:bg-[#F7F8FC]"
              >
                Talk to us
              </Link>
            </div>
          </div>

          <div className="relative rounded-[32px] border border-[#E4E2F0] bg-white p-3 shadow-[0_24px_70px_-40px_rgba(15,21,51,0.35)]">
            <div className="grid grid-cols-2 gap-2">
              <img
                src={stepChoose}
                alt="Learners choosing a certification"
                className="aspect-[4/3] w-full rounded-[18px] object-cover"
              />
              <img
                src={stepLive}
                alt="Learner attending a live class"
                className="aspect-[4/3] w-full rounded-[18px] object-cover"
              />
              <img
                src={stepCertificate}
                alt="Learner receiving a certificate"
                className="aspect-[4/3] w-full rounded-[18px] object-cover"
              />
              <div className="flex aspect-[4/3] flex-col justify-between rounded-[18px] bg-[#121032] p-4 text-white">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#FDB92F]">
                  One complete journey
                </p>
                <div>
                  <p className="font-display text-3xl font-extrabold">20 h</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-white/70">
                    Live classes · practice · project
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#E4E2F0] bg-[#121032] text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-5 gap-y-4 px-4 py-5 sm:grid-cols-5 sm:px-6">
          {[
            ["20 hours", "each certification"],
            ["6 weeks", "one reliable rhythm"],
            ["3 × 45-min", "live classes a week"],
            ["Personalised Tutor", "adapts to each pace"],
            ["Certificate via Certifier", "verifiable credential"],
          ].map(([value, label]) => (
            <div key={label} className="text-center">
              <p className="font-display text-sm font-extrabold text-[#FDB92F] sm:text-base">
                {value}
              </p>
              <p className="mt-1 text-[10px] font-bold text-white/65">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#5B4CF5]">
            In three steps
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Choose · Learn live · Build &amp; certify
          </h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <article
              key={step.number}
              className="overflow-hidden rounded-[28px] border border-[#E4E2F0] bg-white shadow-[0_18px_45px_-38px_rgba(15,21,51,0.45)]"
            >
              <div className="relative aspect-[16/9]">
                <img
                  src={STEP_IMAGES[index]}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <span className="absolute bottom-4 left-5 flex h-10 w-10 items-center justify-center rounded-xl bg-[#5B4CF5] font-display text-sm font-extrabold text-white shadow-md">
                  {step.number}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-extrabold">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5A5872]">{step.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#F7F8FC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#5B4CF5]">
              The 70/20/10 learning model
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Live teaching first, backed by practice and a real project
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {LEARNING_MODEL.map((part, index) => (
              <article
                key={part.title}
                className="overflow-hidden rounded-[24px] bg-white ring-1 ring-[#E4E2F0]"
              >
                <img
                  src={MODEL_IMAGES[index]}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-3xl font-extrabold text-[#5B4CF5]">
                      {part.percent}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#F7F8FC] px-3 py-1 text-xs font-bold text-[#5A5872]">
                      <Clock3 className="h-3.5 w-3.5" />
                      {part.hours}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-extrabold">{part.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A5872]">{part.body}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 overflow-x-auto rounded-[28px] border border-[#E4E2F0] bg-white">
            <table className="w-full min-w-[900px] border-collapse text-left">
              <thead className="bg-[#F7F8FC]">
                <tr>
                  {[
                    "Component",
                    "Hours",
                    "How it is delivered",
                    "Learner experience",
                    "Completion gate",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="px-5 py-4 text-[10px] font-bold uppercase tracking-wide text-[#9896A9]"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {LEARNING_MODEL_TABLE.map((row) => (
                  <tr key={row.component} className="border-t border-[#E4E2F0]">
                    <td className="px-5 py-4 text-sm font-bold">{row.component}</td>
                    <td className="px-5 py-4 text-sm font-bold text-[#5B4CF5]">{row.hours}</td>
                    <td className="px-5 py-4 text-xs leading-relaxed text-[#5A5872]">
                      {row.delivery}
                    </td>
                    <td className="px-5 py-4 text-xs leading-relaxed text-[#5A5872]">
                      {row.experience}
                    </td>
                    <td className="px-5 py-4 text-xs leading-relaxed text-[#5A5872]">{row.gate}</td>
                  </tr>
                ))}
                <tr className="border-t border-[#E4E2F0] bg-[#F7F8FC]">
                  <td className="px-5 py-4 text-sm font-bold">Total</td>
                  <td className="px-5 py-4 text-sm font-bold text-[#5B4CF5]">20.0</td>
                  <td className="px-5 py-4 text-xs leading-relaxed text-[#5A5872]">
                    70% Facilitator Led + 20% Self-Paced + 10% Project/Capstone
                  </td>
                  <td className="px-5 py-4 text-xs leading-relaxed text-[#5A5872]">
                    One complete learning journey
                  </td>
                  <td className="px-5 py-4 text-xs leading-relaxed text-[#5A5872]">
                    Certificate decision
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#5B4CF5]">
            Week by week
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            The same reliable six-week rhythm
          </h2>
          <p className="mt-3 text-sm text-[#5A5872]">
            Week 3 includes a 30-minute milestone clinic for individual feedback.
          </p>
        </div>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {LEARNING_WEEKS.map((item, index) => (
            <li
              key={item.week}
              className="overflow-hidden rounded-[24px] border border-[#E4E2F0] bg-white"
            >
              <img
                src={WEEK_IMAGES[index]}
                alt=""
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-4">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#5B4CF5] text-xs font-extrabold text-white">
                    {index + 1}
                  </span>
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#9896A9]">
                    {item.week}
                  </p>
                </div>
                <h3 className="mt-3 font-display text-base font-extrabold">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5A5872]">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-[#F7F8FC] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1fr]">
          <div className="relative">
            <img
              src={stepLive}
              alt="Personalised Tutor supporting a learner"
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full rounded-[28px] object-cover"
            />
            <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-2xl bg-white p-3 shadow-xl">
              <img src={tutorRobot} alt="" className="h-14 w-14 object-contain" />
              <div>
                <p className="text-[10px] font-bold text-[#5B4CF5]">Personalised Tutor</p>
                <p className="mt-1 max-w-40 text-[10px] leading-snug text-[#5A5872]">
                  You've nailed loops! Ready to try functions at your own pace?
                </p>
              </div>
            </div>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#5B4CF5]">
              Personalised Tutor
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Guidance that adapts to every learner's pace
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5A5872]">
              Alongside live classes, each learner gets a Personalised Tutor: personalised guidance
              and support that adapts to their pace, helping them practise, get unstuck and keep
              moving towards their project and certificate.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Support matched to each learner's pace and progress",
                "Help with practice, questions and project work between classes",
                "Keeps learners on track towards their certificate",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-sm font-semibold text-[#0D0C1D]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[11px] text-[#9896A9]">
              Tutor format, availability and access details: TBC
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#121032] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FDB92F]">
              Assessment
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              One common rubric; complexity rises with age
            </h2>
          </div>
          <div className="mt-10 overflow-x-auto rounded-[28px] border border-white/10">
            <table className="w-full min-w-[900px] border-collapse text-left">
              <thead className="bg-white/5">
                <tr>
                  {[
                    "Area",
                    "Weight",
                    "Pre-elementary / Elementary",
                    "Middle / High School",
                    "College / Professional",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="px-5 py-4 text-[10px] font-bold uppercase tracking-wide text-white/60"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ASSESSMENT_RUBRIC.map((row) => (
                  <tr key={row.area} className="border-t border-white/10">
                    <td className="px-5 py-4 text-sm font-bold">{row.area}</td>
                    <td className="px-5 py-4 text-sm font-bold text-[#FDB92F]">{row.weight}</td>
                    <td className="px-5 py-4 text-xs leading-relaxed text-white/70">
                      {row.preElementary}
                    </td>
                    <td className="px-5 py-4 text-xs leading-relaxed text-white/70">
                      {row.middleHigh}
                    </td>
                    <td className="px-5 py-4 text-xs leading-relaxed text-white/70">
                      {row.collegeProfessional}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-[#121032] py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1fr]">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FDB92F]">
              Certified by Certifier
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Every certificate is a verifiable digital credential
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              When a learner passes a certification, Certcia issues their certificate through
              Certifier as a verifiable digital credential. Learners can share it on LinkedIn, add
              it to a portfolio or send it to a school, so anyone can check it is genuine.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                ["One per certification", "Each of the 30 certifications is issued separately."],
                ["Verifiable", "A digital credential others can check."],
                ["Shareable", "LinkedIn, portfolios and school applications."],
              ].map(([title, body]) => (
                <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs font-bold">{title}</p>
                  <p className="mt-2 text-[11px] leading-relaxed text-white/65">{body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] bg-[#F7F8FC] p-5 text-[#0D0C1D] shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-extrabold">Certcia</span>
              <img src={certifierLogo} alt="Certifier" className="h-5 w-auto" />
            </div>
            <div className="mt-5 rounded-[20px] border border-[#E4E2F0] bg-white p-6 text-center">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9896A9]">
                Certificate of achievement · Sample
              </p>
              <p className="mt-5 text-sm text-[#5A5872]">
                <strong className="text-[#0D0C1D]">[Learner name]</strong>
                <br />
                has successfully completed the 20-hour skill certification
              </p>
              <p className="mt-4 font-display text-lg font-extrabold">M1 · Python Foundations</p>
              <p className="mt-2 text-xs text-[#5A5872]">
                Middle School · 14 h live · 4 h self-paced · 2 h project
              </p>
              <p className="mt-3 text-[10px] font-bold text-[#5B4CF5]">
                Rubric ≥ 70% · responsible-use check ✓
              </p>
              <div className="mt-6 flex items-center justify-between border-t border-[#E4E2F0] pt-4">
                <span className="text-[9px] text-[#9896A9]">Credential ID · SAMPLE</span>
                <span className="rounded-full bg-[#5B4CF5] px-3 py-1 text-[9px] font-bold text-white">
                  Verifiable digital credential
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#5B4CF5]">
            Earning the certificate
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Four requirements, clearly stated
          </h2>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATE_REQUIREMENTS.map((item) => (
            <article key={item.number} className="rounded-[24px] border border-[#E4E2F0] p-5">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-[#14B8A6]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9896A9]">
                  {item.number}
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-extrabold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5A5872]">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-[#E4E2F0] bg-[#F7F8FC] py-16">
        <div className="mx-auto grid max-w-5xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.35fr_1fr]">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#5B4CF5]">
              Format questions
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold">FAQ</h2>
            <img
              src={tutorRobot}
              alt="Certcia Personalised Tutor"
              loading="lazy"
              decoding="async"
              className="mt-8 h-56 w-56 object-contain"
            />
          </div>
          <div className="grid gap-3">
            {FAQS.map((faq, index) => (
              <details
                key={faq.question}
                open={index === 0}
                className="rounded-2xl bg-white p-5 ring-1 ring-[#E4E2F0]"
              >
                <summary className="cursor-pointer text-sm font-bold">{faq.question}</summary>
                <p className="mt-3 text-sm leading-relaxed text-[#5A5872]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-7xl rounded-[32px] bg-gradient-to-r from-[#5B4CF5] via-[#6D4BCE] to-[#F25C3B] px-6 py-10 text-white sm:px-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/70">
                Find the right first certification
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold">
                Tell us who is learning and we will suggest where to start.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/learning"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-[#5B4CF5]"
              >
                Find a certification <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex h-11 items-center rounded-full border border-white/40 px-6 text-sm font-bold text-white"
              >
                Talk to us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
