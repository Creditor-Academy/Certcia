import { Check, Star } from "lucide-react";
import type { ReactNode } from "react";
import pictureAlgorithm from "@/assets/certily/make-picture-algorithm.webp";
import kidsTablets from "@/assets/certily/step-1-choose.webp";
import kidsFloor from "@/assets/certily/hero-kids-floor.webp";
import dataStory from "@/assets/certily/make-data-story.webp";
import certificatePhoto from "@/assets/certily/step-3-certificate.webp";
import familyLaptop from "@/assets/certily/hero-main.webp";
import certifierLogo from "@/assets/certily/certifier-logo.webp";
import professionalImg from "@/assets/pathway/professional.jfif";

// Drop-in photos: add pre-showcase and pre-outcome (.png, .webp or .jpg) to src/assets/certily/
// and they replace the stand-ins automatically.
const dropIns = import.meta.glob("@/assets/certily/pre-{showcase,outcome}.{png,webp,jpg}", {
  eager: true,
  import: "default",
}) as Record<string, string>;
function dropIn(name: string): string | undefined {
  const key = Object.keys(dropIns).find((k) => k.includes(`/${name}.`));
  return key ? dropIns[key] : undefined;
}

const PEACH = "#FFF1EB";

const ORDER: Record<
  string,
  {
    title: string;
    intro: string;
    steps: {
      step: string;
      title: string;
      body: string;
      image: string;
      bg: string;
      badge?: boolean;
    }[];
  }
> = {
  "pre-elementary": {
    title: "P1 → choose P2/P3 → choose P4/P5",
    intro: "Buy one or several; the full pathway is optional.",
    steps: [
      {
        step: "Step 1",
        title: "P1",
        body: "Start here: Playful Algorithms and Patterns",
        image: pictureAlgorithm,
        bg: "#FFFFFF",
      },
      {
        step: "Step 2",
        title: "P2 or P3",
        body: "Choose: Creative Coding with Blocks · Digital Safety and Smart Devices",
        image: kidsTablets,
        bg: PEACH,
      },
      {
        step: "Step 3",
        title: "P4 or P5",
        body: "Choose: Early Robotics and Logic · AI Around Us: People, Pictures and Voices",
        image: kidsFloor,
        bg: "#FFFFFF",
      },
      {
        step: "Step 4",
        title: "Showcase",
        body: "Category completion and badge (full pathway)",
        image: dropIn("pre-showcase") ?? certificatePhoto,
        bg: "linear-gradient(135deg,#FFF1EB,#FFE3EE)",
        badge: true,
      },
    ],
  },
};

const OUTCOME: Record<
  string,
  {
    kicker: string;
    title: string;
    intro: string;
    items: { code: string; text: string }[];
    image: string;
  }
> = {
  "pre-elementary": {
    kicker: "Portfolio outcome",
    title: "What your learner finishes with",
    intro: "Pattern/algorithm artefacts, block project, safety role-play, robotics/AI awareness.",
    items: [
      { code: "P1", text: "Picture algorithm, sorting task, oral explanation" },
      { code: "P2", text: "Working block project, annotated sequence, show-and-tell" },
      { code: "P3", text: "Safe-use routine, role-play, poster" },
      { code: "P4", text: "Robot route, explanation, observation" },
      { code: "P5", text: "Sort examples into human/machine/both; explain checking" },
    ],
    image: dropIn("pre-outcome") ?? familyLaptop,
  },
};

const MIDDLE_SCHOOL_ORDER = {
  title: "M1 → choose M2/M3 → choose M4/M5",
  intro: "Buy one or several; the full pathway is optional.",
  steps: [
    {
      step: "Step 1",
      title: "M1",
      body: "Start with Python Foundations and Computational Thinking",
      image: kidsTablets,
      bg: "#FFFFFF",
    },
    {
      step: "Step 2",
      title: "M2 or M3",
      body: "Choose Data Literacy and Visualisation · How AI Works",
      image: dataStory,
      bg: PEACH,
    },
    {
      step: "Step 3",
      title: "M4 or M5",
      body: "Choose Prototyping · Cyber Safety and Responsible Technology",
      image: kidsFloor,
      bg: "#FFFFFF",
    },
    {
      step: "Step 4",
      title: "Showcase",
      body: "Category completion and badge (full pathway)",
      image: certificatePhoto,
      bg: "linear-gradient(135deg,#DDF7F3,#E8F8F5)",
      badge: true,
    },
  ],
};
ORDER.middle = MIDDLE_SCHOOL_ORDER;
ORDER.middleschool = MIDDLE_SCHOOL_ORDER;

const MIDDLE_SCHOOL_OUTCOME = {
  kicker: "Portfolio outcome",
  title: "What your learner finishes with",
  intro:
    "Python scripts, data stories, AI experiments, working prototypes and a responsible-technology campaign.",
  items: [
    { code: "M1", text: "Readable Python, data structures, tests and algorithm explanation" },
    { code: "M2", text: "Clean dataset, chart, data dictionary and limitations" },
    { code: "M3", text: "Low-code model experiment, error analysis and concept map" },
    { code: "M4", text: "Prototype, system diagram, feedback and test report" },
    { code: "M5", text: "Threat model, safety checklist and response exercise" },
  ],
  image: familyLaptop,
};
OUTCOME.middle = MIDDLE_SCHOOL_OUTCOME;
OUTCOME.middleschool = MIDDLE_SCHOOL_OUTCOME;

// High School follows H1, one H2/H3/H4 elective, and H5 after two
// High School certifications have been completed.
const HIGH_SCHOOL_ORDER = {
  title: "H1 → choose H2/H3/H4 → H5",
  intro:
    "Start with H1, choose one elective, then complete H5 after two High School certifications.",
  steps: [
    {
      step: "Step 1",
      title: "H1",
      body: "Start with Applied Python, Algorithms and Software Engineering",
      image: kidsTablets,
      bg: "#FFFFFF",
    },
    {
      step: "Step 2",
      title: "H2, H3 or H4",
      body: "Choose machine learning, generative AI media literacy or data science",
      image: dataStory,
      bg: PEACH,
    },
    {
      step: "Step 3",
      title: "H5",
      body: "Build an AI product or robotics capstone after two High School certifications",
      image: kidsFloor,
      bg: "#FFFFFF",
    },
    {
      step: "Step 4",
      title: "Defence",
      body: "Present the portfolio, architecture, impact assessment and evidence",
      image: certificatePhoto,
      bg: "linear-gradient(135deg,#EEF3FF,#E4ECFF)",
      badge: true,
    },
  ],
};
ORDER.high = HIGH_SCHOOL_ORDER;
ORDER.highschool = HIGH_SCHOOL_ORDER;

const HIGH_SCHOOL_OUTCOME = {
  kicker: "Portfolio outcome",
  title: "What your learner finishes with",
  intro:
    "A software repository, machine-learning evidence, grounded GenAI work, reproducible data analysis and a defendable AI product or robotics capstone.",
  items: [
    { code: "H1", text: "Repository, requirements, test suite and review record" },
    { code: "H2", text: "Notebook, evaluation report, model card and defence" },
    { code: "H3", text: "Prompt matrix, source-grounded artefact and risk register" },
    { code: "H4", text: "Notebook, reproducibility checklist, report and dashboard" },
    { code: "H5", text: "Capstone, architecture, impact assessment, user test and defence" },
  ],
  image: familyLaptop,
};
OUTCOME.high = HIGH_SCHOOL_OUTCOME;
OUTCOME.highschool = HIGH_SCHOOL_OUTCOME;

// College & Universities follows U1, one U2/U3/U4 elective, and U5 after
// the required technical or governance elective has been completed.
const COLLEGE_UNIVERSITY_ORDER = {
  title: "U1 → U2/U3/U4 → U5",
  intro: "Buy one or several; the full pathway is optional.",
  steps: [
    {
      step: "Step 1",
      title: "U1",
      body: "Start here: AI and Machine Learning Foundations",
      image: kidsTablets,
      bg: "#FFFFFF",
    },
    {
      step: "Step 2",
      title: "U2 or U3 or U4",
      body:
        "Choose: Data Engineering, Analytics and Visualisation · Deep Learning, Computer Vision and NLP · Responsible AI, Governance and Policy",
      image: dataStory,
      bg: PEACH,
    },
    {
      step: "Step 3",
      title: "U5",
      body: "AI Research, MLOps and Portfolio Capstone",
      image: kidsFloor,
      bg: "#FFFFFF",
    },
    {
      step: "Step 4",
      title: "Showcase",
      body: "Category completion and badge (full pathway)",
      image: certificatePhoto,
      bg: "linear-gradient(135deg,#F4F0FF,#ECE6FF)",
      badge: true,
    },
  ],
};
ORDER.college = COLLEGE_UNIVERSITY_ORDER;
ORDER.collegeuniversity = COLLEGE_UNIVERSITY_ORDER;

const COLLEGE_UNIVERSITY_OUTCOME = {
  kicker: "Portfolio outcome",
  title: "What your learner finishes with",
  intro: "Technical/policy portfolio, reproducible evidence and viva.",
  items: [
    { code: "U1", text: "Code, experiment log, technical report and viva" },
    { code: "U2", text: "Data model, pipeline, quality checks and dashboard" },
    { code: "U3", text: "Notebook, architecture explanation and evaluation" },
    { code: "U4", text: "Impact assessment, policy memo and presentation" },
    { code: "U5", text: "Research/deployment artefact, README, poster and viva" },
  ],
  image: familyLaptop,
};
OUTCOME.college = COLLEGE_UNIVERSITY_OUTCOME;
OUTCOME.collegeuniversity = COLLEGE_UNIVERSITY_OUTCOME;

const PROFESSIONAL_ORDER = {
  title: "P6 → P7 → P8/P9 → optional P10",
  intro: "The recommended route is three certifications; P10 is an additional trainer option.",
  steps: [
    {
      step: "Step 1",
      title: "P6",
      body: "AI Literacy for Business Leaders",
      image: professionalImg,
      bg: "#FFFFFF",
    },
    {
      step: "Step 2",
      title: "P7",
      body: "Prompt Design, AI Productivity and Review",
      image: dataStory,
      bg: PEACH,
    },
    {
      step: "Step 3",
      title: "P8 or P9",
      body: "Choose No-Code AI Automation or AI Product, Data and Risk Management",
      image: kidsTablets,
      bg: "#FFFFFF",
    },
    {
      step: "Optional",
      title: "P10",
      body: "Educator and Trainer Certificate in AI and Coding",
      image: certificatePhoto,
      bg: "linear-gradient(135deg,#EAF5F1,#DDEFE9)",
      badge: true,
    },
  ],
};
ORDER.professional = PROFESSIONAL_ORDER;

const PROFESSIONAL_OUTCOME = {
  kicker: "Professional outcome",
  title: "What you finish with",
  intro:
    "A practical portfolio of workplace artefacts, operating guidance and responsible AI decisions.",
  items: [
    { code: "P6", text: "Use-case canvas, vendor checklist, risk register and roadmap" },
    { code: "P7", text: "Prompt library, review protocol and before/after workflow" },
    { code: "P8", text: "Workflow, data-flow diagram, test matrix and SOP" },
    { code: "P9", text: "PRD, evaluation plan, risk register and operations plan" },
    { code: "P10", text: "Lesson plans, rubric, safeguarding checklist and board mapping" },
  ],
  image: professionalImg,
};
OUTCOME.professional = PROFESSIONAL_OUTCOME;

export function AgeOrderSection({ slug }: { slug: string }) {
  const d = ORDER[slug];
  if (!d) return null;
  return (
    <section className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C2410C]">
          Recommended order
        </p>
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0D0C1D] sm:text-4xl">
          {d.title}
        </h2>
        <p className="mt-3 text-sm text-[#5A5872] sm:text-base">{d.intro}</p>

        <div
          className="mt-8 overflow-hidden rounded-2xl"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 250px), 1fr))",
            gap: 1,
            background: "#E7E3F7",
            border: "1px solid #E7E3F7",
          }}
        >
          {d.steps.map((s) => (
            <div key={s.step} className="flex flex-col" style={{ background: s.bg }}>
              <div className="relative">
                <img
                  src={s.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="w-full object-cover"
                  style={{ aspectRatio: "2.6 / 1" }}
                />
                {s.badge && (
                  <span
                    aria-hidden
                    className="absolute -bottom-1 right-3 flex h-12 w-12 items-center justify-center rounded-full p-[3px]"
                    style={{
                      background: "conic-gradient(#FF6B4A,#FDB92F,#14B8A6,#2F6BFF,#8B5CF6,#FF6B4A)",
                    }}
                  >
                    <span className="flex h-full w-full flex-col items-center justify-center rounded-full bg-[#1A1145] text-white">
                      <Star className="h-3 w-3 fill-[#FDB92F] text-[#FDB92F]" />
                      <span className="text-[6px] font-extrabold tracking-wider">BADGE</span>
                    </span>
                  </span>
                )}
              </div>
              <div className="p-4">
                <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#8E8BB0]">
                  {s.step}
                </p>
                <p className="mt-1.5 font-display text-[16px] font-extrabold text-[#0D0C1D]">
                  {s.title}
                </p>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#5A5872]">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AgeOutcomeSection({ slug }: { slug: string }) {
  const d = OUTCOME[slug];
  if (!d) return null;
  return (
    <section className="py-16 sm:py-20" style={{ backgroundColor: PEACH }}>
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20">
        <img
          src={d.image}
          alt="A parent and child learning to code together"
          loading="lazy"
          decoding="async"
          className="mx-auto w-full max-w-[500px] rounded-3xl object-cover shadow-[0_30px_70px_-30px_rgba(15,21,51,0.45)] lg:mx-0"
          style={{ aspectRatio: "1.12 / 1" }}
        />
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C2410C]">
            {d.kicker}
          </p>
          <h2 className="mt-3 max-w-md font-display text-3xl font-extrabold leading-tight tracking-tight text-[#0D0C1D] sm:text-4xl">
            {d.title}
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#5A5872] sm:text-base">
            {d.intro}
          </p>

          <ul className="mt-5 space-y-2.5">
            {d.items.map((it): ReactNode => (
              <li key={it.code} className="flex items-start gap-3 text-[13px] text-[#0D0C1D]">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DDF7F3]">
                  <Check className="h-3 w-3 text-[#0F9F8F]" />
                </span>
                <span>
                  <strong className="font-bold">{it.code}:</strong> {it.text}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-6 inline-flex items-center gap-3 rounded-xl bg-[#1A1145] px-3.5 py-2">
            <span className="text-[8px] font-semibold uppercase leading-tight tracking-[0.12em] text-white/80">
              Certificates
              <br />
              issued via
            </span>
            <img src={certifierLogo} alt="Certifier" className="h-3.5 w-auto" />
          </div>
        </div>
      </div>
    </section>
  );
}
