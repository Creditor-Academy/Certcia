import { Link } from "@tanstack/react-router";
import { Check, ChevronDown, ShieldCheck } from "lucide-react";
import packagesHero from "@/assets/certily/packages-hero.webp";
import tutorRobot from "@/assets/certily/tutor-robot.webp";
import certificatePhoto from "@/assets/certily/step-3-certificate.webp";
import bundlePhoto from "@/assets/certily/pkg-bundle.webp";
import threePhoto from "@/assets/certily/make-data-story.webp";
import fullPhoto from "@/assets/certily/make-capstone-defence.webp";
import crossPhoto from "@/assets/certily/pkg-cross-category.webp";
import annualPhoto from "@/assets/certily/make-ai-workflow.webp";

type PackageData = {
  title: string;
  description: string;
  image: string;
  price: string;
  meta: string;
  bestFor: string;
  bullets: readonly string[];
  cta: string;
  ctaTo: "/learning/select" | "/contact";
  featured?: boolean;
};

const PACKAGES: PackageData[] = [
  {
    title: "Single Certificate",
    description: "Any one certification from any category",
    image: certificatePhoto,
    price: "$49–$249/month",
    meta: "1 certification · 20 hours",
    bestFor: "Trial, targeted skill or short-term goal",
    bullets: [
      "Lowest commitment; certificate issued independently",
      "Certificates via Certifier + Personalised Tutor",
    ],
    cta: "Enrol now",
    ctaTo: "/learning/select",
  },
  {
    title: "Two-Certificate Bundle",
    description: "Any two related certifications",
    image: bundlePhoto,
    price: "$98–$498/month",
    meta: "2 certifications · 40 hours",
    bestFor: "Learner wants a focused skill pair",
    bullets: [
      "Pair two related skills; each certificate issued independently",
      "Certificates via Certifier + Personalised Tutor",
    ],
    cta: "Enrol now",
    ctaTo: "/learning/select",
  },
  {
    title: "Three-Certificate Pathway",
    description: "Three certifications in a recommended sequence",
    image: threePhoto,
    price: "$147–$747/month",
    meta: "3 certifications · 60 hours",
    bestFor: "Learner wants a term-length pathway",
    bullets: ["Bundle by category or theme", "Certificates via Certifier + Personalised Tutor"],
    cta: "Enrol now",
    ctaTo: "/learning/select",
  },
  {
    title: "Full Category Pathway",
    description: "All five certifications in one category",
    image: fullPhoto,
    price: "$245–$1,245/month",
    meta: "5 certifications · 100 hours",
    bestFor: "Complete age/role pathway",
    bullets: [
      "Issue five certificates plus category completion badge",
      "Certificates via Certifier + Personalised Tutor",
    ],
    cta: "Enrol now",
    ctaTo: "/learning/select",
    featured: true,
  },
  {
    title: "Cross-Category Progression",
    description: "Five certifications selected across stages or roles",
    image: crossPhoto,
    price: "From $245/month",
    meta: "5 certifications · 100 hours",
    bestFor: "Mixed-age family or professional progression",
    bullets: [
      "Use diagnostic placement and advisor approval",
      "Certificates via Certifier + Personalised Tutor",
    ],
    cta: "Book a placement chat",
    ctaTo: "/contact",
  },
  {
    title: "Annual Academy Pass",
    description: "Access to a planned set of certifications during the year",
    image: annualPhoto,
    price: "Custom pricing",
    meta: "Custom",
    bestFor: "Families/organisations planning multiple learners",
    bullets: [
      "Define expiry, cohort access, support and make-up policy",
      "Certificates via Certifier + Personalised Tutor",
    ],
    cta: "Request a pass",
    ctaTo: "/contact",
  },
];

const COMPARISON_ROWS = [
  [
    "Single Certificate",
    "1",
    "20",
    "14",
    "4",
    "2",
    "Trial, targeted skill or short-term goal",
    "$49–$249/month",
  ],
  [
    "Two-Certificate Bundle",
    "2",
    "40",
    "28",
    "8",
    "4",
    "Learner wants a focused skill pair",
    "$98–$498/month",
  ],
  [
    "Three-Certificate Pathway",
    "3",
    "60",
    "42",
    "12",
    "6",
    "Learner wants a term-length pathway",
    "$147–$747/month",
  ],
  [
    "Full Category Pathway",
    "5",
    "100",
    "70",
    "20",
    "10",
    "Complete age/role pathway",
    "$245–$1,245/month",
  ],
  [
    "Cross-Category Progression",
    "5",
    "100",
    "70",
    "20",
    "10",
    "Mixed-age family or professional progression",
    "From $245/month",
  ],
  [
    "Annual Academy Pass",
    "Custom",
    "Custom",
    "Custom",
    "Custom",
    "Custom",
    "Families/organisations planning multiple learners",
    "On request",
  ],
] as const;

const ENROLMENT_STEPS = [
  ["Tell us who is learning", "Choose an age group or role"],
  ["Pick a package", "A certification, bundle or pathway"],
  ["Choose a start date", "Join the next live cohort or start flexible guided lessons"],
  ["Start Week 1", "Orientation, diagnostic and your Personalised Tutor"],
] as const;

const FAQS = [
  {
    question: "Can I buy more than one certification?",
    answer:
      "Yes: one, a 2–3 certification bundle, a full category pathway or a cross-category package.",
  },
  {
    question: "Is there a discount on bundles?",
    answer:
      "Packages total the listed monthly stage rate ($49–$249/month per certification, already reduced from standard rates). Eligible students, educators, and financial-aid applicants can also apply for up to 30% off.",
  },
  {
    question: "Do bundles share one certificate?",
    answer:
      "No. Each certification is issued separately via Certifier; a full pathway also earns a category badge.",
  },
  {
    question: "What is your refund / make-up policy?",
    answer:
      "Individual pathway purchases include a 14-day money-back guarantee. Missed live sessions can be caught up via recorded classes, milestone clinics, or make-up sessions arranged with your advisor.",
  },
] as const;

function PackageCard({ pkg }: { pkg: (typeof PACKAGES)[number] }) {
  return (
    <article
      className={`relative overflow-hidden rounded-[22px] border bg-white ${
        pkg.featured
          ? "border-[#5B4CF5] shadow-[0_22px_55px_-30px_rgba(91,76,245,0.55)]"
          : "border-[#E4E2F0] shadow-[0_18px_45px_-38px_rgba(15,21,51,0.45)]"
      }`}
    >
      {pkg.featured && (
        <span className="absolute right-4 top-4 z-10 rounded-full bg-[#5B4CF5] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
          Most complete
        </span>
      )}
      <div className="relative aspect-[16/9] overflow-hidden">
        <img
          src={pkg.image}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/35 to-transparent" />
      </div>
      <div className="p-5 sm:p-6">
        <h3 className="font-display text-xl font-extrabold tracking-tight text-[#0D0C1D]">
          {pkg.title}
        </h3>
        <p className="mt-2 min-h-10 text-sm leading-relaxed text-[#5A5872]">{pkg.description}</p>
        <p className="mt-4 font-display text-sm font-extrabold text-[#5B4CF5]">{pkg.price}</p>
        <p className="mt-4 text-sm font-bold text-[#0D0C1D]">{pkg.meta}</p>
        <p className="mt-4 text-xs font-bold uppercase tracking-[0.12em] text-[#9896A9]">
          Best for
        </p>
        <p className="mt-1 text-sm text-[#5A5872]">{pkg.bestFor}</p>
        <ul className="mt-5 space-y-3">
          {pkg.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-2.5 text-sm leading-relaxed text-[#5A5872]">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]" />
              {bullet}
            </li>
          ))}
        </ul>
        <Link
          to={pkg.ctaTo}
          className="mt-6 inline-flex h-11 items-center rounded-full bg-[#5B4CF5] px-6 text-sm font-bold text-white shadow-[0_10px_24px_-12px_rgba(91,76,245,0.7)] transition-colors hover:bg-[#4A3BE8]"
        >
          {pkg.cta}
        </Link>
      </div>
    </article>
  );
}

export function PackagesPage() {
  return (
    <div className="overflow-x-hidden bg-white text-[#0D0C1D]">
      <section className="relative overflow-hidden bg-[#F7F8FC] pb-16 pt-28 sm:pb-20 lg:pt-32">
        <div className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-[#5B4CF5]/10 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="text-xs font-semibold text-[#5A5872]">
              Home <span className="px-1 text-[#9896A9]">›</span> Packages &amp; enrol
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#E4E2F0] bg-white px-3 py-1.5 text-xs font-bold text-[#5A5872]">
              <span className="h-2 w-2 rounded-full bg-[#5B4CF5]" />
              Packages &amp; enrol
            </div>
            <h1 className="mt-6 max-w-3xl font-display text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl xl:text-[3.8rem]">
              Choose the package that fits your learner
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#5A5872] sm:text-lg">
              Start with a single certification, build a focused pair or plan a full pathway. Every
              certification builds a skill and is issued separately via Certifier, so progress
              always counts.
            </p>
            <p className="mt-5 text-sm font-semibold text-[#5A5872]">
              Monthly pricing by stage: $49 Pre-elementary · $79 Elementary · $99 Middle School ·
              $149 High School · $199 College · $249 Professional
            </p>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[32px] border border-[#E4E2F0] bg-white p-3 shadow-[0_24px_70px_-40px_rgba(15,21,51,0.35)]">
              <img
                src={packagesHero}
                alt="A parent and daughter holding a certificate, with learning scenes inset"
                className="h-[260px] w-full rounded-[22px] object-cover object-center sm:h-[320px] lg:h-[360px]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#E4E2F0] bg-[#121032] text-white">
        <div className="mx-auto grid max-w-[1140px] grid-cols-2 items-center gap-y-4 px-4 py-4 sm:h-[72px] sm:grid-cols-5 sm:gap-y-0 sm:px-0 sm:py-0">
          {[
            ["6 age groups", "from Nursery to Professional"],
            ["30 certifications", "five in each age group"],
            ["20 h each", "live + project"],
            ["Certificate via Certifier", "issued separately"],
            ["Personalised Tutor", "adapts to each pace"],
          ].map(([value, label], index) => (
            <div
              key={label}
              className={`relative text-center ${
                index < 4
                  ? "sm:after:absolute sm:after:right-[-10px] sm:after:top-1/2 sm:after:-translate-y-1/2 sm:after:text-white/35 sm:after:content-['•']"
                  : ""
              }`}
            >
              <p className="font-display text-base font-extrabold text-[#FDB92F]">{value}</p>
              <p className="mt-1 text-[11px] font-bold text-white/65">{label}</p>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto grid max-w-[1140px] grid-cols-1 items-center gap-4 px-4 py-4 sm:h-[71px] sm:grid-cols-[300px_1fr] sm:gap-0 sm:px-0 sm:py-0">
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/55">
              The 6 age groups
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {[
                "Pre-elementary",
                "Elementary",
                "Middle School",
                "High School",
                "College & Universities",
                "Professional",
              ].map((age) => (
                <span
                  key={age}
                  className="h-10 whitespace-nowrap rounded-full border border-white/15 bg-white/10 px-4 py-2.5 text-[12px] font-bold text-white/90"
                >
                  {age}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <PackageCard key={pkg.title} pkg={pkg} />
          ))}
        </div>
      </section>

      <section className="bg-[#F7F8FC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#5B4CF5]">
              Compare side by side
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Package comparison
            </h2>
          </div>
          <div className="mt-10 overflow-x-auto rounded-[22px] border border-[#E4E2F0] bg-white">
            <table className="w-full min-w-[980px] border-collapse text-left">
              <thead className="bg-[#121032] text-white">
                <tr>
                  {[
                    "Package",
                    "Certs",
                    "Hours",
                    "Facilitator-led",
                    "Self-paced",
                    "Project",
                    "Best for",
                    "Price",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="px-4 py-4 text-[11px] font-bold uppercase tracking-[0.08em]"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row, index) => (
                  <tr key={row[0]} className={index % 2 === 0 ? "bg-white" : "bg-[#F7F8FC]"}>
                    {row.map((cell, cellIndex) => (
                      <td
                        key={`${row[0]}-${cellIndex}`}
                        className={`px-4 py-4 text-sm ${
                          cellIndex === 0 ? "font-bold text-[#0D0C1D]" : "text-[#5A5872]"
                        }`}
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

      <section className="mx-auto max-w-[1228px] px-4 pb-20 pt-16 sm:px-0 sm:pt-28">
        <div className="text-left">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#5B4CF5]">
            How enrolment works
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Four simple steps
          </h2>
        </div>
        <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {ENROLMENT_STEPS.map(([title, body], index) => (
            <article
              key={title}
              className={`min-h-[243px] rounded-[22px] p-8 ${
                ["bg-[#FFF7EA]", "bg-[#FFF9DC]", "bg-[#EAFBFB]", "bg-[#EDF5FF]"][index]
              }`}
            >
              <div className="flex h-[54px] w-[54px] items-center justify-center rounded-full bg-white font-display text-lg font-extrabold text-[#0D0C1D]">
                {index + 1}
              </div>
              <h3 className="mt-7 font-display text-xl font-extrabold">{title}</h3>
              <p className="mt-2 text-base leading-relaxed text-[#5A5872]">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-[#E4E2F0] bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.35fr_1fr]">
          <div>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight">
              Buying questions
            </h2>
            <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-[#E4E2F0] px-4 py-3 text-sm font-semibold text-[#5A5872]">
              <ShieldCheck className="h-4 w-4 text-[#14B8A6]" />
              Certificates issued separately
            </div>
            <img
              src={tutorRobot}
              alt="Personalised Tutor"
              loading="lazy"
              decoding="async"
              className="mt-6 w-28"
            />
          </div>
          <div className="space-y-3">
            {FAQS.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-[18px] border border-[#E4E2F0] bg-[#F7F8FC] px-5 py-4"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold">
                  {faq.question}
                  <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#5A5872]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
