export const AGE_GROUPS = [
  { label: "Pre-elementary", cls: "bg-[#FF6B4A] text-white" },
  { label: "Elementary", cls: "bg-[#FDB92F] text-[#3B2A00]" },
  { label: "Middle School", cls: "bg-[#14B8A6] text-white" },
  { label: "High School", cls: "bg-[#2F6BFF] text-white" },
  { label: "College & Universities", cls: "bg-[#8B5CF6] text-white" },
  { label: "Professional", cls: "bg-[#0F5C4A] text-white" },
];

export const IDEA_CARDS = [
  {
    kicker: "01 · Skill-based learning",
    title: "Learn real skills by doing",
    body: "Every certification builds named skills (coding, data, AI, design, safety) through live classes and a project learners make themselves.",
    bg: "from-[#6D5DF8] to-[#5B4CF5]",
  },
  {
    kicker: "02 · Certified by Certifier",
    title: "Prove it with a verifiable certificate",
    body: "Pass, and your certificate is issued via Certifier as a verifiable digital credential you can share on LinkedIn or in a portfolio.",
    bg: "from-[#2F6BFF] to-[#1E4FD0]",
  },
  {
    kicker: "03 · Personalised Tutor",
    title: "Supported at your own pace",
    body: "A Personalised Tutor gives guidance and support that adapts to each learner's pace, between and beyond the live classes.",
    bg: "from-[#F25C3B] to-[#D9363E]",
  },
];

export const AGE_CARDS = [
  { id: "pre-elementary", label: "Pre-elementary", badge: "Nursery–K-2",
    desc: "Pattern/algorithm artefacts, block project, safety role-play, robot/AI awareness.",
    tags: ["Pattern & sequencing", "Block coding", "Digital safety", "AI awareness"],
    accent: "#FF6B4A", ink: "#C2410C", tint: "#FFEDE8", badgeText: "#FFFFFF" },
  { id: "elementary", label: "Elementary", badge: "Grades 3-5",
    desc: "Coding project, data story, prototype, AI experiment, AI safety defence.",
    tags: ["Coding games", "Data detective", "Robotics & sensors", "Responsible GenAI"],
    accent: "#FDB92F", ink: "#92400E", tint: "#FFF4D6", badgeText: "#3B2A00" },
  { id: "middle", label: "Middle School", badge: "Grades 6-8",
    desc: "Python project, data notebook, AI experiment, prototype, threat model.",
    tags: ["Python", "Data thinking", "How AI works", "Cyber safety"],
    accent: "#14B8A6", ink: "#0F766E", tint: "#DDF7F3", badgeText: "#FFFFFF" },
  { id: "high", label: "High School", badge: "Grades 9-12",
    desc: "Software repository, ML/data/GenAI evidence and capstone defence.",
    tags: ["Software engineering", "Machine learning", "Generative AI", "Data science"],
    accent: "#2F6BFF", ink: "#1D4ED8", tint: "#E3ECFF", badgeText: "#FFFFFF" },
  { id: "college", label: "College & Uni", badge: "Postsecondary",
    desc: "Technical/policy portfolios, reproducible evidence and viva.",
    tags: ["ML foundations", "Data engineering", "Deep learning", "AI governance"],
    accent: "#8B5CF6", ink: "#6D28D9", tint: "#EEE7FF", badgeText: "#FFFFFF" },
  { id: "professional", label: "Professional", badge: "Adults, leaders & educators",
    desc: "Use-case, workflow/product/risk/teaching portfolio.",
    tags: ["AI literacy", "Prompt design", "No-code automation", "AI product & risk"],
    accent: "#0F5C4A", ink: "#0F5C4A", tint: "#DDEFE9", badgeText: "#FFFFFF" },
];

export const STEPS = [
  {
    num: "1",
    title: "Choose an age group & skill",
    body: "Pick from six age groups and five certifications in each. Start with one, or plan a pathway.",
    color: "#C2410C",
    showChips: true,
  },
  {
    num: "2",
    title: "Learn live for 6 weeks",
    body: "Three 45-minute live classes a week, short self-paced practice, and a Personalised Tutor adapting to your pace.",
    color: "#2F54EB",
    showChips: false,
  },
  {
    num: "3",
    title: "Build a project, earn a certificate",
    body: "Make and present a real artefact. Pass, and get a verifiable certificate issued via Certifier.",
    color: "#7C3AED",
    showChips: false,
  },
];

export const JOURNEY = [
  { id: "pre-elementary", label: "Pre-elementary", grade: "Nursery–K-2", color: "#FF6B4A", text: "#FFFFFF",
    skills: ["Patterns & sequencing", "Block coding", "Digital safety", "AI awareness"] },
  { id: "elementary", label: "Elementary", grade: "Grades 3-5", color: "#FDB92F", text: "#3B2A00",
    skills: ["Coding games", "Data detective", "Robotics & sensors", "Responsible GenAI"] },
  { id: "middle", label: "Middle School", grade: "Grades 6-8", color: "#14B8A6", text: "#FFFFFF",
    skills: ["Python", "Data literacy", "How AI works", "Cyber safety"] },
  { id: "high", label: "High School", grade: "Grades 9-12", color: "#2F6BFF", text: "#FFFFFF",
    skills: ["Software engineering", "Machine learning", "Generative AI", "Data science"] },
  { id: "college", label: "College & Uni", grade: "Postsecondary", color: "#8B5CF6", text: "#FFFFFF",
    skills: ["ML foundations", "Data engineering", "Deep learning", "AI governance"] },
  { id: "professional", label: "Professional", grade: "Adults, leaders & educators", color: "#0F5C4A", text: "#FFFFFF",
    skills: ["AI literacy", "Prompt design", "No-code automation", "AI product & risk"] },
];

export type PathwayCard = {
  id: string;
  age: string;
  title: string;
  hours: string;
  skills: string[];
  stages: { label: string; title: string; body: string }[];
  outcome: string;
  accent: string;
  text: string;
};

export const PATHWAYS_PAGE = {
  title: "A clear skills pathway for every age and ambition",
  body:
    "Parents can stop after one certificate or continue to a full pathway. Each step builds new skills on the last, ends with a portfolio piece and earns a certificate issued via Certifier.",
  seoTitle: "AI & Coding Learning Pathways by Age",
  seoDescription:
    "Follow a clear AI and coding roadmap from Nursery to professional. Stop after one certificate or continue through a 100-hour pathway with a showcase.",
};

export const PATHWAY_CARDS: PathwayCard[] = [
  {
    id: "pre-elementary",
    age: "Nursery–K-2",
    title: "Pre-elementary sampler",
    hours: "100 h",
    skills: ["Patterns & sequencing", "Block coding", "Digital safety", "AI awareness"],
    stages: [
      { label: "Stage 1", title: "P1", body: "Start with Playful Algorithms and Patterns" },
      { label: "Stage 2", title: "Choose P2 or P3", body: "Block coding or digital safety" },
      { label: "Stage 3", title: "Choose P4 or P5", body: "Robotics & logic or AI awareness" },
      { label: "Stage 4", title: "Optional family showcase", body: "Share the learner's portfolio" },
      { label: "Stage 5", title: "Progress to Elementary", body: "Continue when ready" },
    ],
    outcome: "Pattern/algorithm, block, safety, robotics and AI-awareness artefacts",
    accent: "#FF6B4A",
    text: "#FFFFFF",
  },
  {
    id: "elementary",
    age: "Grades 3–5",
    title: "Elementary creator",
    hours: "100 h",
    skills: ["Coding games", "Data detective", "Robotics & sensors", "Responsible GenAI"],
    stages: [
      { label: "Stage 1", title: "E1", body: "Start with Coding Stories, Games and Animations" },
      { label: "Stage 2", title: "E2", body: "Build data and digital citizenship skills" },
      { label: "Stage 3", title: "Choose E3 or E4", body: "Robotics & sensors or AI explorers" },
      { label: "Stage 4", title: "E5", body: "Responsible generative AI" },
      { label: "Stage 5", title: "Category completion", body: "Showcase the full portfolio" },
    ],
    outcome: "Coding, data, prototype, AI experiment and GenAI verification",
    accent: "#FDB92F",
    text: "#3B2A00",
  },
  {
    id: "middle",
    age: "Grades 6–8",
    title: "Middle school builder",
    hours: "100 h",
    skills: ["Python", "Data literacy", "How AI works", "Cyber safety"],
    stages: [
      { label: "Stage 1", title: "M1", body: "Start with Python Foundations" },
      { label: "Stage 2", title: "M2 or M3", body: "Choose data literacy or AI perception" },
      { label: "Stage 3", title: "M4", body: "Build a web, app or physical-computing prototype" },
      { label: "Stage 4", title: "M5", body: "Complete cyber safety and responsible technology" },
      { label: "Stage 5", title: "Category completion", body: "Showcase the full portfolio" },
    ],
    outcome: "Python, data, AI, prototype and cyber-safety portfolio",
    accent: "#14B8A6",
    text: "#FFFFFF",
  },
  {
    id: "high",
    age: "Grades 9–12",
    title: "High school AI pathway",
    hours: "100 h",
    skills: ["Software engineering", "Machine learning", "Generative AI", "Data science"],
    stages: [
      { label: "Stage 1", title: "H1", body: "Start with Applied Python and Software Engineering" },
      { label: "Stage 2", title: "H2, H3 or H4", body: "Choose ML, GenAI or data science" },
      { label: "Stage 3", title: "Second elective", body: "Add a second specialism" },
      { label: "Stage 4", title: "H5", body: "Complete the AI product or robotics capstone" },
      { label: "Stage 5", title: "Capstone defence", body: "Present and defend the portfolio" },
    ],
    outcome: "Software repository, AI/data/GenAI evidence and capstone",
    accent: "#2F6BFF",
    text: "#FFFFFF",
  },
  {
    id: "college",
    age: "College & Universities",
    title: "University pathway",
    hours: "100 h",
    skills: ["ML foundations", "Data engineering", "Deep learning", "AI governance"],
    stages: [
      { label: "Stage 1", title: "U1", body: "Start with AI and Machine Learning Foundations" },
      { label: "Stage 2", title: "U2, U3 or U4", body: "Choose data, deep learning or governance" },
      { label: "Stage 3", title: "Second elective", body: "Add a second technical or policy elective" },
      { label: "Stage 4", title: "U5", body: "Complete the research and MLOps capstone" },
      { label: "Stage 5", title: "Viva and portfolio", body: "Defend reproducible evidence" },
    ],
    outcome: "Technical/research/governance portfolio",
    accent: "#8B5CF6",
    text: "#FFFFFF",
  },
  {
    id: "professional",
    age: "Professional",
    title: "Professional leader pathway",
    hours: "80 h",
    skills: ["AI literacy", "Prompt design", "No-code automation", "AI product & risk"],
    stages: [
      { label: "Stage 1", title: "P6", body: "Start with AI Literacy for Business Leaders" },
      { label: "Stage 2", title: "P7", body: "Build prompt design and review capability" },
      { label: "Stage 3", title: "P8 or P9", body: "Choose automation or AI product and risk" },
      { label: "Stage 4", title: "Implementation review", body: "Present the workplace portfolio" },
      { label: "Stage 5", title: "Optional P10", body: "Add educator and trainer skills" },
    ],
    outcome: "Use-case, prompt, workflow/product/risk portfolio",
    accent: "#0F5C4A",
    text: "#FFFFFF",
  },
];

export type HowItWorksStep = {
  number: string;
  title: string;
  body: string;
};

export type LearningModelPart = {
  percent: string;
  hours: string;
  title: string;
  body: string;
};

export type LearningWeek = {
  week: string;
  title: string;
  body: string;
};

export type AssessmentArea = {
  area: string;
  weight: string;
  preElementary: string;
  middleHigh: string;
  collegeProfessional: string;
};

export const HOW_IT_WORKS_PAGE = {
  title: "How a Certcia skill certification works",
  body:
    "Every certification follows the same six-week rhythm: live classes, self-paced practice, a Personalised Tutor and a real project, ending in a verifiable certificate issued via Certifier.",
  seoTitle: "How Certcia Certifications Work",
  seoDescription:
    "Learn how Certcia certifications work: 20 hours over six weeks, live teaching, self-paced practice, a Personalised Tutor, project assessment and a certificate via Certifier.",
};

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    number: "01",
    title: "Choose an age group & skill",
    body: "Six age groups, five certifications each. Prerequisites are listed on every certification.",
  },
  {
    number: "02",
    title: "Learn live for 6 weeks",
    body: "18 live classes plus a milestone clinic, self-paced practice and a Personalised Tutor at your pace.",
  },
  {
    number: "03",
    title: "Build, present, get certified",
    body: "Submit your artefact, meet the rubric and responsible-use check, and receive your certificate via Certifier.",
  },
];

export const LEARNING_MODEL: LearningModelPart[] = [
  {
    percent: "70%",
    hours: "14 h",
    title: "Facilitator-led classes",
    body: "18 × 45-minute classes, three a week for six weeks, plus one 30-minute milestone clinic.",
  },
  {
    percent: "20%",
    hours: "4 h",
    title: "Self-paced learning",
    body: "Videos, readings, practice and quizzes, about 40 minutes a week.",
  },
  {
    percent: "10%",
    hours: "2 h",
    title: "Project & capstone",
    body: "Create, test, document and present a meaningful artefact.",
  },
];

export const LEARNING_WEEKS: LearningWeek[] = [
  {
    week: "Week 1",
    title: "Orientation",
    body: "Diagnostic, core concepts and demonstration. Choose a problem or creative brief.",
  },
  {
    week: "Week 2",
    title: "Guided lab",
    body: "Coding, data or design practice. Draft artefact checkpoint.",
  },
  {
    week: "Week 3",
    title: "Build + clinic",
    body: "Troubleshoot, get feedback and attend the 30-minute milestone clinic.",
  },
  {
    week: "Week 4",
    title: "Applied studio",
    body: "Deeper skills, revision and evidence collection.",
  },
  {
    week: "Week 5",
    title: "Test & review",
    body: "User/model testing, critique and the responsible-use review.",
  },
  {
    week: "Week 6",
    title: "Present",
    body: "Final studio, presentations or defence, and next-pathway advice.",
  },
];

export const ASSESSMENT_RUBRIC: AssessmentArea[] = [
  {
    area: "Conceptual understanding",
    weight: "25%",
    preElementary: "Picture, oral explanation, demonstration or concept map",
    middleHigh: "Quiz, concept map, explanation or code walkthrough",
    collegeProfessional: "Technical report, policy memo, viva or applied analysis",
  },
  {
    area: "Application / technical skill",
    weight: "30%",
    preElementary: "Block program, chart, physical prototype or checked creative work",
    middleHigh: "Python program, notebook, model experiment, prototype or capstone",
    collegeProfessional: "Reproducible code, pipeline, deployment, governance plan or product artefact",
  },
  {
    area: "Responsible practice",
    weight: "20%",
    preElementary: "Safe-use routine, source check, consent/privacy explanation",
    middleHigh: "Risk check, data limitations, testing, citation and responsible-use analysis",
    collegeProfessional: "Impact assessment, monitoring, controls, policy, security and compliance reasoning",
  },
  {
    area: "Communication / collaboration",
    weight: "15%",
    preElementary: "Show-and-tell, team role and reflection",
    middleHigh: "Presentation, peer review, documentation and teamwork",
    collegeProfessional: "Defence, stakeholder presentation, portfolio README and review record",
  },
  {
    area: "Process / reflection",
    weight: "10%",
    preElementary: "Before/after drawing or simple reflection",
    middleHigh: "Debugging log, test record and reflection",
    collegeProfessional: "Experiment log, version history, lessons learned and next-step plan",
  },
];

export const CERTIFICATE_REQUIREMENTS = [
  {
    number: "01",
    title: "Complete the learning",
    body: "Attend the live classes and finish the self-paced work.",
  },
  {
    number: "02",
    title: "Submit the artefact",
    body: "The project or capstone, with explanation or defence.",
  },
  {
    number: "03",
    title: "Meet the rubric threshold",
    body: "70% is the recommended pass mark.",
  },
  {
    number: "04",
    title: "Responsible-use check",
    body: "Required in every certification.",
  },
] as const;

export const MAKES = [
  { badge: "Pre-elementary · P1", caption: "Picture algorithm", color: "#FF6B4A", text: "#FFFFFF" },
  { badge: "Elementary · E1", caption: "Block-coded game", color: "#FDB92F", text: "#3B2A00" },
  { badge: "Middle School · M2", caption: "Data story & chart", color: "#14B8A6", text: "#FFFFFF" },
  { badge: "Middle/High · M4, E3", caption: "Sensor prototype", color: "#14B8A6", text: "#FFFFFF" },
  { badge: "High School · H5", caption: "Capstone defence", color: "#2F6BFF", text: "#FFFFFF" },
  { badge: "Professional · P8", caption: "AI workflow & SOP", color: "#0F5C4A", text: "#FFFFFF" },
];


export type AgePage = {
  label: string;
  range: string;
  title: string;
  body: string;
  chips: string[];
  certCard: { title: string; sub: string };
  seoTitle: string;
  seoDescription: string;
};


export const AGE_PAGES: Record<string, AgePage> = {
  "pre-elementary": {
    label: "Pre-elementary",
    range: "Nursery–K-2",
    title: "Playful coding and AI awareness for Nursery to K-2",
    body: "Little learners start with stories, songs and patterns, long before any screen time is needed. Across five certifications they learn to give instructions, spot patterns, use devices kindly and safely, and notice where AI shows up in everyday life. Live facilitators lead every class, and AI awareness is taught without model training or child accounts.",
    chips: ["Nursery–K-2", "5 certifications", "20 hours each", "6 weeks each", "100-hour pathway"],
    certCard: { title: "5 skill certifications", sub: "P1 to P5 · 20 hours each" },
    seoTitle: "Coding & AI Awareness for Nursery–K-2",
    seoDescription:
      "Playful, safe first steps in patterns, block coding, robotics and AI awareness. Five 20-hour certifications for the youngest learners.",
  },
};

const MIDDLE_SCHOOL_PAGE: AgePage = {
  label: "Middle School",
  range: "Grades 6–8",
  title: "Python, data and AI courses for Middle School (Grades 6–8)",
  body:
    "Middle School is where learners make the jump from blocks to real text code. Starting with Python Foundations, students learn the data pipeline behind AI, run their own model experiments, prototype web and physical-computing projects and build lasting cyber-safety habits. Each certification ends with evidence they can keep: readable code, a clean dataset, a test report or a threat model.",
  chips: ["Grades 6–8", "5 certifications", "20 hours each", "6 weeks each", "100-hour pathway"],
  certCard: { title: "5 skill certifications", sub: "M1 to M5 · 20 hours each" },
  seoTitle: "Python, AI & Data Courses for Grades 6–8",
  seoDescription:
    "Live Python, data, AI and cyber-safety certifications for Grades 6–8. Six-week, 20-hour courses where students build real projects.",
};

AGE_PAGES.middle = MIDDLE_SCHOOL_PAGE;
// Keep the requested /ai-courses/middleschool URL and the existing middle slug in sync.
AGE_PAGES.middleschool = MIDDLE_SCHOOL_PAGE;

// High School page content used by the dynamic /ai-courses/$age route.
const HIGH_SCHOOL_PAGE: AgePage = {
  label: "High School",
  range: "Grades 9–12",
  title: "AI and machine learning courses for High School (Grades 9–12)",
  body:
    "High School learners move from programming foundations to building and defending real AI systems. Across five certifications, they engineer software, evaluate machine-learning models, work with generative AI and media, analyse scientific and social data, and finish with a portfolio capstone that proves what they can do.",
  chips: ["Grades 9–12", "5 certifications", "20 hours each", "6 weeks each", "100-hour pathway"],
  certCard: { title: "5 developer certifications", sub: "H1 to H5 · 20 hours each" },
  seoTitle: "AI & Machine Learning Courses for Grades 9–12 | Certcia",
  seoDescription:
    "Software engineering, machine learning, GenAI and data science certifications for Grades 9–12, ending in a portfolio capstone defence.",
};

AGE_PAGES.high = HIGH_SCHOOL_PAGE;
// Keep the requested /ai-courses/highschool URL and the existing high slug in sync.
AGE_PAGES.highschool = HIGH_SCHOOL_PAGE;

// College & Universities page content used by the dynamic /ai-courses/$age route.
const COLLEGE_UNIVERSITY_PAGE: AgePage = {
  label: "College & Universities",
  range: "Postsecondary",
  title: "Stackable AI and machine learning certifications for college and university",
  body:
    "For postsecondary learners, Certcia bridges taught theory and real AI work. Five stackable certifications cover ML foundations, data engineering, deep learning for vision and language, and responsible AI governance, ending in a research and MLOps capstone. Each one is assessed with reproducible evidence and a viva.",
  chips: ["Postsecondary", "5 certifications", "20 hours each", "6 weeks each", "100-hour pathway"],
  certCard: { title: "5 stackable certifications", sub: "U1 to U5 · 20 hours each" },
  seoTitle: "AI & Machine Learning Certifications for Students | Certcia",
  seoDescription:
    "Stackable AI, data engineering, deep learning, responsible AI and MLOps certifications for college and university students, assessed by viva.",
};

AGE_PAGES.college = COLLEGE_UNIVERSITY_PAGE;
// Keep the requested /ai-courses/collegeuniversity URL and the existing college slug in sync.
AGE_PAGES.collegeuniversity = COLLEGE_UNIVERSITY_PAGE;

// Professional page content used by the dynamic /ai-courses/$age route.
const PROFESSIONAL_PAGE: AgePage = {
  label: "Professional",
  range: "Adults, leaders & educators",
  title: "Practical AI certifications for working professionals",
  body:
    "Professional certifications turn AI literacy into practical workplace capability. Five specialist courses cover executive AI decisions, prompt productivity, no-code automation, AI product and risk management, and educator or trainer delivery. The recommended route is P6, P7 and one of P8 or P9; P10 is optional for trainers and educators.",
  chips: ["Adults & educators", "5 certifications", "20 hours each", "6 weeks each", "60-hour recommended route"],
  certCard: { title: "5 specialist certifications", sub: "P6 to P10 · 20 hours each" },
  seoTitle: "AI Certifications for Professionals | Certcia",
  seoDescription:
    "Practical AI certifications for leaders, professionals and educators, covering AI literacy, prompt productivity, automation, product risk and trainer skills.",
};

AGE_PAGES.professional = PROFESSIONAL_PAGE;


export type AgeSkills = {
  title: string;
  intro: string;
  accent: string;
  badgeText: string;
  ink?: string;
  items: { code: string; title: string; body: string }[];
};

// Skill tiles for each age page (same slugs as AGE_PAGES).
export const AGE_SKILLS: Record<string, AgeSkills> = {
  "pre-elementary": {
    title: "Five skills for Nursery–K-2",
    intro: "One skill per certification. Each tile links to the full certification below.",
    accent: "#FF7A59",
    badgeText: "#3B1300",
    items: [
      { code: "P1", title: "Patterns & algorithms", body: "Build sequencing, patterns and instructions through play." },
      { code: "P2", title: "Block coding", body: "Introduce screen-based coding through stories and animation." },
      { code: "P3", title: "Digital safety", body: "Develop safe, kind and purposeful device use." },
      { code: "P4", title: "Robotics & logic", body: "Use programmable toys or simulations to practise logic." },
      { code: "P5", title: "AI awareness", body: "Introduce AI awareness without model training or child accounts." },
    ],
  },
};

const MIDDLE_SCHOOL_SKILLS: AgeSkills = {
  title: "Five skills for Grades 6–8",
  intro: "One skill per certification. Each tile links to the full certification below.",
  accent: "#14B8A6",
  badgeText: "#FFFFFF",
  ink: "#0F766E",
  items: [
    { code: "M1", title: "Python programming", body: "Transition to text programming and systematic problem solving." },
    { code: "M2", title: "Data literacy", body: "Teach the data pipeline that supports AI." },
    { code: "M3", title: "How AI works", body: "Introduce AI through accessible experiments." },
    { code: "M4", title: "Prototyping", body: "Combine code, interface, sensors or APIs." },
    { code: "M5", title: "Cyber safety", body: "Build security habits and ethical reasoning." },
  ],
};

AGE_SKILLS.middle = MIDDLE_SCHOOL_SKILLS;
AGE_SKILLS.middleschool = MIDDLE_SCHOOL_SKILLS;

// High School skills are kept separate so the dynamic age route can reuse the
// same skill-section component without duplicating its rendering logic.
const HIGH_SCHOOL_SKILLS: AgeSkills = {
  title: "Five skills for Grades 9–12",
  intro: "One skill per certification. Each tile links to the full certification below.",
  accent: "#2F6BFF",
  badgeText: "#FFFFFF",
  ink: "#1D4ED8",
  items: [
    {
      code: "H1",
      title: "Software engineering",
      body: "Build production-grade Python software with tests, version control and documentation.",
    },
    {
      code: "H2",
      title: "Machine learning",
      body: "Train, evaluate and explain models with reliable metrics and error analysis.",
    },
    {
      code: "H3",
      title: "Generative AI",
      body: "Use language and multimodal AI responsibly with grounding and human review.",
    },
    {
      code: "H4",
      title: "Data science",
      body: "Turn complex datasets into reproducible findings and clear visual stories.",
    },
    {
      code: "H5",
      title: "AI product & robotics",
      body: "Design, test and defend an AI product or robotics capstone.",
    },
  ],
};

AGE_SKILLS.high = HIGH_SCHOOL_SKILLS;
AGE_SKILLS.highschool = HIGH_SCHOOL_SKILLS;

// College & Universities skills are kept separate so the dynamic age route can
// reuse the same skill-section component without duplicating rendering logic.
const COLLEGE_UNIVERSITY_SKILLS: AgeSkills = {
  title: "Five skills for Postsecondary",
  intro: "One skill per certification. Each tile links to the full certification below.",
  accent: "#8B5CF6",
  badgeText: "#FFFFFF",
  ink: "#6D28D9",
  items: [
    {
      code: "U1",
      title: "ML foundations",
      body: "Bridge to undergraduate AI study.",
    },
    {
      code: "U2",
      title: "Data engineering",
      body: "Build data foundations for AI teams.",
    },
    {
      code: "U3",
      title: "Deep learning: vision & NLP",
      body: "Survey modern architectures through experiments.",
    },
    {
      code: "U4",
      title: "Responsible AI & policy",
      body: "Develop judgement to design, procure, audit or regulate AI.",
    },
    {
      code: "U5",
      title: "Research & MLOps",
      body: "Prepare for research, graduate study and entry-level AI work.",
    },
  ],
};

AGE_SKILLS.college = COLLEGE_UNIVERSITY_SKILLS;
AGE_SKILLS.collegeuniversity = COLLEGE_UNIVERSITY_SKILLS;

const PROFESSIONAL_SKILLS: AgeSkills = {
  title: "Five skills for professionals",
  intro: "One skill per certification. Each tile links to the full certification below.",
  accent: "#0F5C4A",
  badgeText: "#FFFFFF",
  ink: "#0F5C4A",
  items: [
    {
      code: "P6",
      title: "AI literacy for leaders",
      body: "Make informed AI adoption decisions without programming.",
    },
    {
      code: "P7",
      title: "Prompt productivity",
      body: "Improve quality, efficiency and accountability in everyday work.",
    },
    {
      code: "P8",
      title: "AI automation",
      body: "Build safe no-code and low-code workflows around approved tools.",
    },
    {
      code: "P9",
      title: "AI product & risk",
      body: "Manage AI initiatives from discovery, evaluation and launch to monitoring.",
    },
    {
      code: "P10",
      title: "AI & coding training",
      body: "Deliver age-appropriate, inclusive and safe AI and coding learning.",
    },
  ],
};

AGE_SKILLS.professional = PROFESSIONAL_SKILLS;


export type AgeCert = {
  code: string;
  title: string;
  purpose: string;
  modules: string[];
  outcomes?: string;
  skills: string[];
  evidence: string;
  forWho: string;
  prerequisites: string;
};

export type AgeCerts = {
  eyebrow: string;
  stage: string; // stage id used by the learning page
  title: string;
  intro: string;
  hours: string;
  time: string;
  toPass: string;
  accent: string;
  ink: string;
  tint: string;
  line: string;
  badgeText: string;
  pathwayBg?: string;
  items: AgeCert[];
  pathway: { eyebrow: string; title: string; body: string; button: string };
};

// Full certification cards for each age page (same slugs as AGE_PAGES).
export const AGE_CERTS: Record<string, AgeCerts> = {
  "pre-elementary": {
    eyebrow: "Pre-elementary",
    stage: "pre-elementary",
    title: "All five Pre-elementary certifications, in full",
    intro:
      "Purpose, modules, skills, assessment evidence and prerequisites for each one. Every certification can be bought on its own and ends with its own certificate, issued via Certifier.",
    hours: "20 h · 6 weeks",
    time: "20 h: 14 live · 4 self-paced · 2 project",
    toPass: "Rubric ≥ 70% + responsible-use check",
    accent: "#FF7A59",
    ink: "#C2410C",
    tint: "#FFEDE8",
    line: "#FFD9CC",
    badgeText: "#3B1300",
    items: [
      {
        code: "P1",
        title: "Playful Algorithms and Patterns",
        purpose: "Build sequencing, patterns and instructions through play.",
        modules: [
          "Stories, songs and patterns",
          "Unplugged algorithms and sorting",
          "Inputs, outputs and cause/effect",
          "Team challenge and reflection",
        ],
        outcomes: "Sequence instructions; identify patterns; explain input/output; collaborate.",
        skills: ["Early years reasoning", "Computational thinking", "Digital readiness"],
        evidence: "Picture algorithm, sorting task, oral explanation.",
        forWho: "Nursery–K-2",
        prerequisites: "None",
      },
      {
        code: "P2",
        title: "Creative Coding with Blocks",
        purpose: "Introduce screen-based coding through stories and animation.",
        modules: [
          "Sprites, scenes and events",
          "Sequences and loops",
          "Conditions, messages and debugging",
          "Create and present a mini story/game",
        ],
        skills: ["Early programming", "Logic", "Creativity", "Communication"],
        evidence: "Working block project, annotated sequence, show-and-tell.",
        forWho: "K-1 to K-2",
        prerequisites: "Basic device use",
      },
      {
        code: "P3",
        title: "Digital Safety and Smart Devices",
        purpose: "Develop safe, kind and purposeful device use.",
        modules: [
          "Device parts and safe handling",
          "Privacy, passwords and asking for help",
          "Smart assistants, robots and human choice",
          "Safety poster and role-play",
        ],
        skills: ["Digital citizenship", "Online safety", "Human agency"],
        evidence: "Safe-use routine, role-play, poster.",
        forWho: "Nursery–K-2",
        prerequisites: "None",
      },
      {
        code: "P4",
        title: "Early Robotics and Logic",
        purpose: "Use programmable toys or simulations to practise logic.",
        modules: [
          "Robot commands and routes",
          "Sensors, movement and outputs",
          "Loops and simple conditions",
          "Obstacle-course challenge",
        ],
        skills: ["Inputs/outputs", "Algorithms", "Physical computing"],
        evidence: "Robot route, explanation, observation.",
        forWho: "K-2",
        prerequisites: "P1 recommended",
      },
      {
        code: "P5",
        title: "AI Around Us: People, Pictures and Voices",
        purpose: "Introduce AI awareness without model training or child accounts.",
        modules: [
          "Where children see AI",
          "Pictures, voices and recommendations",
          "What machines do well and badly",
          "Human check and reflection",
        ],
        skills: ["Picture sort", "Oral explanation", "Teacher observation"],
        evidence: "Sort examples into human/machine/robot; explain checking.",
        forWho: "K-2",
        prerequisites: "P1 recommended",
      },
    ],
    pathway: {
      eyebrow: "Full pathway",
      title: "All five Pre-elementary certifications",
      body: "100 hours, five certificates (each issued via Certifier) and a category completion badge.",
      button: "See the pathway",
    },
  },
};

const MIDDLE_SCHOOL_CERTS: AgeCerts = {
  eyebrow: "Middle School",
  stage: "middle",
  title: "All five Middle School certifications, in full",
  intro:
    "Purpose, modules, skills, assessment evidence and prerequisites for each one. Every certification can be bought on its own and ends with its own certificate, issued via Certifier.",
  hours: "20 h · 6 weeks",
  time: "20 h: 14 live · 4 self-paced · 2 project",
  toPass: "Rubric ≥ 70% + responsible-use check",
  accent: "#14B8A6",
  ink: "#0F766E",
  tint: "#DDF7F3",
  line: "#B8EAE3",
  badgeText: "#FFFFFF",
  pathwayBg: "#E8F8F5",
  items: [
    {
      code: "M1",
      title: "Python Foundations and Computational Thinking",
      purpose: "Transition to text programming and systematic problem solving.",
      modules: [
        "Variables and syntax",
        "Conditions, loops and functions",
        "Lists, files and debugging",
        "Mini-project and code review",
      ],
      skills: ["Programming", "Algorithms", "Debugging", "Problem solving"],
      evidence: "Readable Python, data structures, tests, algorithm explanation.",
      forWho: "Grades 6–8",
      prerequisites: "Basic typing and maths",
    },
    {
      code: "M2",
      title: "Data Literacy and Visualisation",
      purpose: "Teach the data pipeline that supports AI.",
      modules: [
        "Data types and collection",
        "Cleaning and missing values",
        "Charts and basic statistics",
        "Data story and peer critique",
      ],
      skills: ["Data analysis", "Visualisation", "Bias", "Communication"],
      evidence: "Clean dataset, chart, data dictionary, limitations.",
      forWho: "Grades 6–8",
      prerequisites: "M1 or equivalent",
    },
    {
      code: "M3",
      title: "How AI Works: Perception, Learning and Language",
      purpose: "Introduce AI through accessible experiments.",
      modules: [
        "Perception and representation",
        "Training data, labels and classification",
        "Language, recommendations and GenAI",
        "Model test and error analysis",
      ],
      skills: ["AI4K12 perception", "Learning", "Natural interaction", "Impact"],
      evidence: "Low-code model experiment, error analysis, concept map.",
      forWho: "Grades 6–8",
      prerequisites: "M1 recommended",
    },
    {
      code: "M4",
      title: "Web, App and Physical-Computing Prototyping",
      purpose: "Combine code, interface, sensors or APIs.",
      modules: [
        "User needs and data flow",
        "Web/app or microcontroller basics",
        "APIs, sensors and events",
        "Prototype test and demo",
      ],
      skills: ["Digital solutions", "Systems", "Design", "Coding"],
      evidence: "Prototype, system diagram, feedback, test report.",
      forWho: "Grades 6–8",
      prerequisites: "M1",
    },
    {
      code: "M5",
      title: "Cyber Safety and Responsible Technology",
      purpose: "Build security habits and ethical reasoning.",
      modules: [
        "Accounts, privacy and phishing",
        "Networks and common threats",
        "Secure and inclusive design",
        "Incident-response scenario and campaign",
      ],
      skills: ["Systems", "Security", "Privacy", "Ethics"],
      evidence: "Threat model, safety checklist, response exercise.",
      forWho: "Grades 6–8",
      prerequisites: "None; M1 recommended",
    },
  ],
  pathway: {
    eyebrow: "Full pathway",
    title: "All five Middle School certifications",
    body: "100 hours, five certificates (each issued via Certifier) and a category completion badge.",
    button: "See the pathway",
  },
};

AGE_CERTS.middle = MIDDLE_SCHOOL_CERTS;
AGE_CERTS.middleschool = MIDDLE_SCHOOL_CERTS;

// Detailed High School curriculum cards used by the reusable certification section.
const HIGH_SCHOOL_CERTS: AgeCerts = {
  eyebrow: "High School",
  stage: "high",
  title: "All five High School certifications, in full",
  intro:
    "Purpose, modules, skills, assessment evidence and prerequisites for each one. Every certification can be bought on its own and ends with its own certificate, issued via Certifier.",
  hours: "20 h · 6 weeks",
  time: "20 h: 14 live · 4 self-paced · 2 project",
  toPass: "Rubric ≥ 70% + responsible-use check",
  accent: "#2F6BFF",
  ink: "#1D4ED8",
  tint: "#E3ECFF",
  line: "#C7D7FF",
  badgeText: "#FFFFFF",
  pathwayBg: "#EEF3FF",
  items: [
    {
      code: "H1",
      title: "Applied Python, Algorithms and Software Engineering",
      purpose:
        "Engineer production-grade Python software, architect robust object-oriented systems and master algorithmic problem solving.",
      modules: [
        "Modular and object-oriented design",
        "Data structures and algorithms",
        "Testing, version control and documentation",
        "Team software project",
      ],
      skills: ["Python", "Algorithms", "Testing", "Software design"],
      evidence: "Repository, requirements, test suite and review record.",
      forWho: "Grades 9–12",
      prerequisites: "M1 or equivalent",
    },
    {
      code: "H2",
      title: "Machine Learning Foundations and Evaluation",
      purpose:
        "Master the core mathematics and statistics of machine learning, then rigorously evaluate models with real-world metrics.",
      modules: [
        "Features, labels, train/test",
        "Regression, classification and baselines",
        "Metrics, overfitting and error analysis",
        "Applied model and model card",
      ],
      skills: ["Machine learning", "Statistics", "Evaluation", "Model cards"],
      evidence: "Notebook, evaluation report, model card and defence.",
      forWho: "Grades 9–12",
      prerequisites: "H1 plus algebra/statistics",
    },
    {
      code: "H3",
      title: "Generative AI, Language and Media Literacy",
      purpose:
        "Investigate generative models and synthetic media, then build ethical tools that ground outputs and involve human review.",
      modules: [
        "Language models, prompting and context",
        "Retrieval, citations and grounding",
        "Multimodal media, copyright and deepfakes",
        "Human-in-the-loop product",
      ],
      skills: ["Generative AI", "Prompting", "Media literacy", "AI ethics"],
      evidence: "Prompt matrix, source-grounded artefact and risk register.",
      forWho: "Grades 9–12",
      prerequisites: "H1 recommended",
    },
    {
      code: "H4",
      title: "Data Science for Social and Scientific Problems",
      purpose:
        "Turn raw global datasets into defensible findings through reproducible analysis, statistics and data storytelling.",
      modules: [
        "Question and data acquisition",
        "Cleaning and exploration",
        "Statistics and visual storytelling",
        "Reproducible report and presentation",
      ],
      skills: ["Data science", "Statistics", "Visualisation", "Reproducibility"],
      evidence: "Notebook, reproducibility checklist, report and dashboard.",
      forWho: "Grades 9–12",
      prerequisites: "H1; introductory statistics",
    },
    {
      code: "H5",
      title: "AI Product Design, Robotics and Capstone",
      purpose:
        "Turn AI capabilities into a real-world autonomous or interactive product, then defend the work in a portfolio capstone.",
      modules: [
        "Problem discovery and requirements",
        "Architecture and prototype",
        "Build, test, safety and accessibility",
        "Capstone defence and portfolio",
      ],
      skills: ["Product design", "Robotics", "Systems", "Capstone defence"],
      evidence: "Capstone, architecture, impact assessment, user test and defence.",
      forWho: "Grades 9–12",
      prerequisites: "Two High School certifications",
    },
  ],
  pathway: {
    eyebrow: "Full pathway",
    title: "All five High School certifications",
    body: "100 hours, five certificates (each issued via Certifier) and a category completion badge.",
    button: "See the pathway",
  },
};

AGE_CERTS.high = HIGH_SCHOOL_CERTS;
AGE_CERTS.highschool = HIGH_SCHOOL_CERTS;

// Detailed College & Universities curriculum cards used by the reusable
// certification section.
const COLLEGE_UNIVERSITY_CERTS: AgeCerts = {
  eyebrow: "College & Universities",
  stage: "college",
  title: "All five College & Universities certifications, in full",
  intro:
    "Purpose, modules, skills, assessment evidence and prerequisites for each one. Every certification can be bought on its own and ends with its own certificate, issued via Certifier.",
  hours: "20 h · 6 weeks",
  time: "20 h: 14 live · 4 self-paced · 2 project",
  toPass: "Rubric ≥ 70% + responsible-use check",
  accent: "#8B5CF6",
  ink: "#6D28D9",
  tint: "#EEE7FF",
  line: "#D8CCFF",
  badgeText: "#FFFFFF",
  pathwayBg: "#F4F0FF",
  items: [
    {
      code: "U1",
      title: "AI and Machine Learning Foundations",
      purpose: "Bridge to undergraduate AI study.",
      modules: [
        "Problem formulation and data pipeline",
        "Supervised and unsupervised learning",
        "Optimisation, evaluation and generalisation",
        "Reproducible project and report",
      ],
      skills: ["University AI/ML foundations", "Research practice"],
      evidence: "Code, experiment log, technical report and viva.",
      forWho: "Postsecondary",
      prerequisites: "Programming and quantitative foundations",
    },
    {
      code: "U2",
      title: "Data Engineering, Analytics and Visualisation",
      purpose: "Build data foundations for AI teams.",
      modules: [
        "Relational data and schemas",
        "Ingestion, cleaning and transformation",
        "Analytics and visualisation",
        "Pipeline project and governance note",
      ],
      skills: ["Data systems", "Analytics", "Visualisation", "Governance"],
      evidence: "Data model, pipeline, quality checks and dashboard.",
      forWho: "Postsecondary",
      prerequisites: "Programming and statistics",
    },
    {
      code: "U3",
      title: "Deep Learning, Computer Vision and NLP",
      purpose: "Survey modern architectures through experiments.",
      modules: [
        "Neural networks",
        "Vision and representation learning",
        "Language and embeddings",
        "Experiment and limitations report",
      ],
      skills: ["AI specialisation", "Deep learning", "Vision", "Language"],
      evidence: "Notebook, architecture explanation and evaluation.",
      forWho: "Postsecondary",
      prerequisites: "U1 or equivalent",
    },
    {
      code: "U4",
      title: "Responsible AI, Governance and Policy",
      purpose: "Develop judgement to design, procure, audit or regulate AI.",
      modules: [
        "Human rights, fairness and privacy",
        "Transparency and accountability",
        "Risk and impact assessment",
        "Case analysis and policy",
      ],
      skills: ["UNESCO human-centred AI", "Ethics", "Governance", "Policy"],
      evidence: "Impact assessment, policy memo and presentation.",
      forWho: "Postsecondary",
      prerequisites: "None; technical literacy helpful",
    },
    {
      code: "U5",
      title: "AI Research, MLOps and Portfolio Capstone",
      purpose: "Prepare for research, graduate study and entry-level AI work.",
      modules: [
        "Research question and experiment design",
        "Reproducibility and deployment",
        "Monitoring, drift and documentation",
        "Capstone defence and portfolio",
      ],
      skills: ["Research", "Software engineering", "MLOps", "Employability"],
      evidence: "Research/deployment artefact, README, poster and viva.",
      forWho: "Postsecondary",
      prerequisites: "U1 plus technical/governance elective",
    },
  ],
  pathway: {
    eyebrow: "Full pathway",
    title: "All five College & Universities certifications",
    body: "100 hours, five certificates (each issued via Certifier) and a category completion badge.",
    button: "See the pathway",
  },
};

AGE_CERTS.college = COLLEGE_UNIVERSITY_CERTS;
AGE_CERTS.collegeuniversity = COLLEGE_UNIVERSITY_CERTS;

const PROFESSIONAL_CERTS: AgeCerts = {
  eyebrow: "Professional",
  stage: "professional",
  title: "All five Professional certifications, in full",
  intro:
    "Purpose, modules, skills, assessment evidence and prerequisites for each certification. Every course can be completed on its own and ends with its own certificate, issued via Certifier.",
  hours: "20 h · 6 weeks",
  time: "20 h: 14 live · 4 self-paced · 2 project",
  toPass: "Rubric ≥ 70% + responsible-use check",
  accent: "#0F5C4A",
  ink: "#0F5C4A",
  tint: "#DDEFE9",
  line: "#B9DDD3",
  badgeText: "#FFFFFF",
  pathwayBg: "#EAF5F1",
  items: [
    {
      code: "P6",
      title: "AI Literacy for Business Leaders",
      purpose: "Enable sound AI adoption decisions without programming.",
      modules: [
        "AI concepts and use cases",
        "Data, process and vendor readiness",
        "Risk, privacy and governance",
        "Use-case prioritisation and roadmap",
      ],
      skills: ["AI literacy", "Digital transformation", "Decision-making"],
      evidence: "Use-case canvas, vendor checklist, risk register and roadmap.",
      forWho: "Owners, executives, managers and educators",
      prerequisites: "None",
    },
    {
      code: "P7",
      title: "Prompt Design, AI Productivity and Review",
      purpose: "Improve quality, efficiency and accountability.",
      modules: [
        "Task decomposition and prompt patterns",
        "Context, examples and structured output",
        "Verification, privacy and disclosure",
        "Workflow redesign and measurement",
      ],
      skills: ["Prompt design", "AI productivity", "Media literacy", "Integrity"],
      evidence: "Prompt library, review protocol and before/after workflow.",
      forWho: "AI-enabled professionals",
      prerequisites: "Basic digital literacy",
    },
    {
      code: "P8",
      title: "No-Code/Low-Code AI Automation",
      purpose: "Build safe automations around approved tools.",
      modules: [
        "Process mapping and tool selection",
        "Data flows, APIs and permissions",
        "Exceptions, testing and human approval",
        "Deployable workflow and SOP",
      ],
      skills: ["Automation", "Systems thinking", "Data governance", "Operations"],
      evidence: "Workflow, data-flow diagram, test matrix and SOP.",
      forWho: "Operations, marketing, HR, education and service teams",
      prerequisites: "P6 or equivalent",
    },
    {
      code: "P9",
      title: "AI Product, Data and Risk Management",
      purpose: "Manage AI initiatives from discovery to launch.",
      modules: [
        "Stakeholder discovery and requirements",
        "Data and model requirements",
        "Evaluation, safety and monitoring",
        "Launch plan and review",
      ],
      skills: ["Product management", "AI governance", "Data", "Risk"],
      evidence: "PRD, evaluation plan, risk register and operations plan.",
      forWho: "Product managers, analysts and founders",
      prerequisites: "Professional experience",
    },
    {
      code: "P10",
      title: "Educator and Trainer Certificate in AI and Coding",
      purpose: "Deliver age-appropriate, inclusive and safe AI/coding learning.",
      modules: [
        "Age progression and misconceptions",
        "Unplugged, block, Python and project pedagogy",
        "Ethics, safeguarding and assessment",
        "Micro-teaching and course planning",
      ],
      skills: ["Pedagogy", "Curriculum design", "Assessment", "Responsible AI"],
      evidence: "Lesson plans, rubric, safeguarding checklist and board mapping.",
      forWho: "Teachers, tutors and academy trainers",
      prerequisites: "Teaching or facilitation experience",
    },
  ],
  pathway: {
    eyebrow: "Full pathway",
    title: "All five Professional certifications",
    body: "100 hours, five certificates (each issued via Certifier) and a category completion badge.",
    button: "See the pathway",
  },
};

AGE_CERTS.professional = PROFESSIONAL_CERTS;


export type AgeExtras = {
  hoursTitle: string;
  faqTitle: string;
  faqs: { q: string; a: string; tbc?: boolean }[];
  next: {
    title: string;
    body: string;
    primary: { label: string; to: string; search?: Record<string, string>; hash?: string };
    secondary: { label: string; to: string };
  };
};

// Hours strip title, FAQ and "next step" banner for each age page.
export const AGE_EXTRAS: Record<string, AgeExtras> = {
  "pre-elementary": {
    hoursTitle: "About 3¼ hours a week, plus your Personalised Tutor",
    faqTitle: "Pre-elementary questions",
    faqs: [
      {
        q: "Can we take just one Pre-elementary certification?",
        a: "Yes. Each one can be completed on its own, with its own outcome, artefact and certificate issued via Certifier.",
      },
      {
        q: "Which certification should we start with?",
        a: "The recommended order is P1 → choose P2/P3 → choose P4/P5. Prerequisites are listed on every certification card above.",
      },
      {
        q: "How much time does it take each week?",
        a: "Three 45-minute live classes a week for six weeks, plus about 40 minutes of self-paced work and a 30-minute milestone clinic in Week 3.",
      },
      {
        q: "How is it assessed?",
        a: "A common rubric: understanding 25%, application 30%, responsible practice 20%, communication 15%, reflection 10%. The pass mark is 70% plus a responsible-use check.",
      },
      {
        q: "Is there a Personalised Tutor?",
        a: "Yes: personalised guidance and support that adapts to each learner’s pace. Format and access details:",
        tbc: true,
      },
    ],
    next: {
      title: "Ready for Elementary next?",
      body: "When a learner outgrows Pre-elementary, the Elementary certifications are the next step up.",
      primary: { label: "Explore Elementary", to: "/learning", search: { stage: "elementary" }, hash: "courses-section" },
      secondary: { label: "Talk to an advisor", to: "/contact" },
    },
  },
};

const MIDDLE_SCHOOL_EXTRAS: AgeExtras = {
  hoursTitle: "About 3¼ hours a week, plus your Personalised Tutor",
  faqTitle: "Middle School questions",
  faqs: [
    {
      q: "Can we take just one Middle School certification?",
      a: "Yes. Each one can be completed on its own, with its own outcome, artefact and certificate issued via Certifier.",
    },
    {
      q: "Which certification should we start with?",
      a: "The recommended order is M1 → M2/M3 → M4/M5. Prerequisites are listed on every certification card above.",
    },
    {
      q: "How much time does it take each week?",
      a: "Three 45-minute live classes a week for six weeks, plus about 40 minutes of self-paced work and a 30-minute milestone clinic in Week 3.",
    },
    {
      q: "How is it assessed?",
      a: "A common rubric: understanding 25%, application 30%, responsible practice 20%, communication 15%, reflection 10%. The pass mark is 70% plus a responsible-use check.",
    },
    {
      q: "Is there a Personalised Tutor?",
      a: "Yes: personalised guidance and support that adapts to each learner’s pace. Format and access details:",
      tbc: true,
    },
  ],
  next: {
    title: "Ready for High School next?",
    body: "When a learner outgrows Middle School, the High School certifications are the next step up.",
    primary: { label: "Explore High School", to: "/learning", search: { stage: "high" }, hash: "courses-section" },
    secondary: { label: "Talk to an advisor", to: "/contact" },
  },
};

AGE_EXTRAS.middle = MIDDLE_SCHOOL_EXTRAS;
AGE_EXTRAS.middleschool = MIDDLE_SCHOOL_EXTRAS;

// Supporting information for the High School age page.
const HIGH_SCHOOL_EXTRAS: AgeExtras = {
  hoursTitle: "About 3¼ hours a week, plus your Personalised Tutor",
  faqTitle: "High School questions",
  faqs: [
    {
      q: "Can we take just one High School certification?",
      a: "Yes. Each certification can be completed on its own, with its own outcome, artefact and certificate issued via Certifier.",
    },
    {
      q: "Which certification should we start with?",
      a: "The recommended route is H1, then choose H2, H3 or H4, and finish with H5 after completing two High School certifications.",
    },
    {
      q: "How much time does it take each week?",
      a: "Three 45-minute live classes a week for six weeks, plus about 40 minutes of self-paced work and a 30-minute milestone clinic in Week 3.",
    },
    {
      q: "How is the capstone assessed?",
      a: "H5 uses the common rubric plus a portfolio defence: understanding 25%, application 30%, responsible practice 20%, communication 15%, reflection 10%. The pass mark is 70% plus a responsible-use check.",
    },
    {
      q: "Is there a Personalised Tutor?",
      a: "Yes: personalised guidance and support that adapts to each learner’s pace. Format and access details:",
      tbc: true,
    },
  ],
  next: {
    title: "Ready for College & Universities next?",
    body: "When a learner is ready for advanced technical study, the College & Universities certifications are the next step.",
    primary: {
      label: "Explore College & Universities",
      to: "/learning",
      search: { stage: "college" },
      hash: "courses-section",
    },
    secondary: { label: "Talk to an advisor", to: "/contact" },
  },
};

AGE_EXTRAS.high = HIGH_SCHOOL_EXTRAS;
AGE_EXTRAS.highschool = HIGH_SCHOOL_EXTRAS;

// Supporting information for the College & Universities age page.
const COLLEGE_UNIVERSITY_EXTRAS: AgeExtras = {
  hoursTitle: "About 3¼ hours a week, plus your Personalised Tutor",
  faqTitle: "College & Universities questions",
  faqs: [
    {
      q: "Can we take just one College & Universities certification?",
      a: "Yes. Each one can be completed on its own, with its own outcome, artefact and certificate issued via Certifier.",
    },
    {
      q: "Which certification should we start with?",
      a: "The recommended order is U1 → U2/U3/U4 → U5. Prerequisites are listed on every certification card above.",
    },
    {
      q: "How much time does it take each week?",
      a: "Three 45-minute live classes a week for six weeks, plus about 40 minutes of self-paced work and a 30-minute milestone clinic in Week 3.",
    },
    {
      q: "How is it assessed?",
      a: "A common rubric: understanding 25%, application 30%, responsible practice 20%, communication 15%, reflection 10%. The pass mark is 70% plus a responsible-use check.",
    },
    {
      q: "Is there a Personalised Tutor?",
      a: "Yes: personalised guidance and support that adapts to each learner’s pace. Format and access details:",
      tbc: true,
    },
  ],
  next: {
    title: "Ready for Professional next?",
    body:
      "When a learner outgrows College & Universities, the Professional certifications are the next step up.",
    primary: {
      label: "Explore Professional",
      to: "/learning",
      search: { stage: "professional" },
      hash: "courses-section",
    },
    secondary: { label: "Talk to an advisor", to: "/contact" },
  },
};

AGE_EXTRAS.college = COLLEGE_UNIVERSITY_EXTRAS;
AGE_EXTRAS.collegeuniversity = COLLEGE_UNIVERSITY_EXTRAS;

const PROFESSIONAL_EXTRAS: AgeExtras = {
  hoursTitle: "About 3¼ hours a week, plus your Personalised Tutor",
  faqTitle: "Professional questions",
  faqs: [
    {
      q: "Can I take just one Professional certification?",
      a: "Yes. Each certification can be completed on its own, with its own outcome, artefact and certificate issued via Certifier.",
    },
    {
      q: "Which certification should I start with?",
      a: "The recommended route is P6, then P7, then P8 or P9. P10 is an optional trainer and educator certification.",
    },
    {
      q: "How much time does it take each week?",
      a: "Three 45-minute live classes a week for six weeks, plus about 40 minutes of self-paced work and a 30-minute milestone clinic in Week 3.",
    },
    {
      q: "How are Professional certifications assessed?",
      a: "A common rubric: understanding 25%, application 30%, responsible practice 20%, communication 15%, reflection 10%. The pass mark is 70% plus a responsible-use check.",
    },
    {
      q: "Is there a Personalised Tutor?",
      a: "Yes: personalised guidance and support that adapts to each learner’s pace. Format and access details:",
      tbc: true,
    },
  ],
  next: {
    title: "Ready to apply AI at work?",
    body:
      "Explore the Professional certifications and choose the route that matches your role, team or training goals.",
    primary: {
      label: "Explore Professional certifications",
      to: "/learning",
      search: { stage: "professional" },
      hash: "courses-section",
    },
    secondary: { label: "Talk to an advisor", to: "/contact" },
  },
};

AGE_EXTRAS.professional = PROFESSIONAL_EXTRAS;


// Elementary age page (/ai-courses/elementary)
AGE_PAGES["elementary"] = {
  label: "Elementary",
  range: "Grades 3–5",
  title: "Coding and AI classes for kids in Grades 3–5",
  body: "Children in Grades 3–5 move from following instructions to designing their own. They code stories and games, investigate real data, build sensor-driven inventions, train a no-code AI model and learn to check what generative AI tells them. Every certification ends with a project they present.",
  chips: ["Grades 3–5", "5 certifications", "20 hours each", "6 weeks each", "100-hour pathway"],
  certCard: { title: "5 skill certifications", sub: "E1 to E5 · 20 hours each" },
  seoTitle: "Coding & AI Classes for Kids, Grades 3–5",
  seoDescription:
    "Live coding, data, robotics and AI classes for Grades 3–5. Build games and sensor projects, learn to check generative AI, and earn certificates.",
};


// Elementary skill tiles
AGE_SKILLS["elementary"] = {
  title: "Five skills for Grades 3–5",
  intro: "One skill per certification. Each tile links to the full certification below.",
  accent: "#FDB92F",
  badgeText: "#3B2A00",
  ink: "#9A5B00",
  items: [
    { code: "E1", title: "Coding games & stories", body: "Strengthen block coding and computational thinking." },
    { code: "E2", title: "Data & digital citizenship", body: "Build data literacy, privacy and source-checking habits." },
    { code: "E3", title: "Robotics & sensors", body: "Apply coding to physical systems and engineering design." },
    { code: "E4", title: "How machines learn", body: "Explain data, patterns, predictions and model limitations." },
    { code: "E5", title: "Responsible GenAI", body: "Use generative tools critically, safely and creatively." },
  ],
};


// Elementary certification cards
AGE_CERTS["elementary"] = {
  eyebrow: "Elementary",
  stage: "elementary",
  title: "All five Elementary certifications, in full",
  intro:
    "Purpose, modules, skills, assessment evidence and prerequisites for each one. Every certification can be bought on its own and ends with its own certificate, issued via Certifier.",
  hours: "20 h · 6 weeks",
  time: "20 h: 14 live · 4 self-paced · 2 project",
  toPass: "Rubric ≥ 70% + responsible-use check",
  accent: "#FDB92F",
  ink: "#9A5B00",
  tint: "#FFF4D6",
  line: "#F6E2A8",
  badgeText: "#3B2A00",
  pathwayBg: "#FFF8E1",
  items: [
    {
      code: "E1",
      title: "Coding Stories, Games and Animations",
      purpose: "Strengthen block coding and computational thinking.",
      modules: [
        "Events, loops and variables",
        "Conditions, messages and functions",
        "Debugging and user feedback",
        "Original game/story project",
      ],
      skills: ["Programming", "Algorithms", "Decomposition", "Creativity"],
      evidence: "Working program, algorithm, debugging log.",
      forWho: "Grades 3–5",
      prerequisites: "P2 or equivalent",
    },
    {
      code: "E2",
      title: "Data Detectives and Digital Citizenship",
      purpose: "Build data literacy, privacy and source-checking habits.",
      modules: [
        "Data types and collection",
        "Sorting, charts and patterns",
        "Privacy, consent and misinformation",
        "Team investigation and presentation",
      ],
      skills: ["Data literacy", "Safety", "Communication", "Responsible technology"],
      evidence: "Dataset, chart, source-check and privacy pledge.",
      forWho: "Grades 3–5",
      prerequisites: "Basic spreadsheet or coding",
    },
    {
      code: "E3",
      title: "Young Inventors: Robotics and Sensors",
      purpose: "Apply coding to physical systems and engineering design.",
      modules: [
        "Circuits, sensors and actuators",
        "Control logic and decision rules",
        "Design, build and test",
        "Prototype challenge and reflection",
      ],
      skills: ["Physical computing", "Design thinking", "Systems"],
      evidence: "Prototype/simulator, system diagram, test table.",
      forWho: "Grades 3–5",
      prerequisites: "E1 recommended",
    },
    {
      code: "E4",
      title: "AI Explorers: Learning from Data",
      purpose: "Explain data, patterns, predictions and model limitations.",
      modules: [
        "Examples of classification",
        "Training examples and labels",
        "Predictions, errors and fairness",
        "No-code model experiment",
      ],
      skills: ["AI/ML learning", "Representation", "Data", "Societal impact"],
      evidence: "Model experiment, error log, concept map.",
      forWho: "Grades 3–5",
      prerequisites: "E2 recommended",
    },
    {
      code: "E5",
      title: "Responsible Generative AI for Learners",
      purpose: "Use generative tools critically, safely and creatively.",
      modules: [
        "Prompts and generated patterns",
        "Checking and hallucinations",
        "Attribution, privacy and inclusion",
        "Human-reviewed creative artefact",
      ],
      skills: ["AI literacy", "Media literacy", "Ethics", "Human-centred design"],
      evidence: "Prompt journal, verification checklist, final artefact.",
      forWho: "Grades 4–5",
      prerequisites: "E2 recommended; teacher mediated",
    },
  ],
  pathway: {
    eyebrow: "Full pathway",
    title: "All five Elementary certifications",
    body: "100 hours, five certificates (each issued via Certifier) and a category completion badge.",
    button: "See the pathway",
  },
};