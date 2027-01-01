import { AGE_CERTS, type AgeCert, type AgeCerts } from "@/lib/certily";

type CertificationStage = {
  slug: string;
  recommendedOrder: string;
  next: { stage: string; title: string };
};

const MIDDLE_SCHOOL: CertificationStage = {
  slug: "middle",
  recommendedOrder: "M1 → M2/M3 → M4/M5",
  next: { stage: "high", title: "High School" },
};

const HIGH_SCHOOL: CertificationStage = {
  slug: "high",
  recommendedOrder: "H1 → choose H2/H3/H4 → H5",
  next: { stage: "college", title: "College & Universities" },
};

const COLLEGE_UNIVERSITY: CertificationStage = {
  slug: "college",
  recommendedOrder: "U1 → U2/U3/U4 → U5",
  next: { stage: "professional", title: "Professional" },
};

const CERTIFICATION_STAGES: Record<string, CertificationStage> = {
  M1: MIDDLE_SCHOOL,
  M2: MIDDLE_SCHOOL,
  M3: MIDDLE_SCHOOL,
  M4: MIDDLE_SCHOOL,
  M5: MIDDLE_SCHOOL,
  H1: HIGH_SCHOOL,
  H2: HIGH_SCHOOL,
  H3: HIGH_SCHOOL,
  H4: HIGH_SCHOOL,
  H5: HIGH_SCHOOL,
  U1: COLLEGE_UNIVERSITY,
  U2: COLLEGE_UNIVERSITY,
};

export type CertificationPageData = {
  cert: AgeCert;
  category: AgeCerts;
  siblings: AgeCert[];
  stage: CertificationStage;
};

export function hasCertificationPage(code: string) {
  return code in CERTIFICATION_STAGES;
}

export function getCertificationPage(code: string): CertificationPageData | undefined {
  const stage = CERTIFICATION_STAGES[code];
  if (!stage) return undefined;
  const category = AGE_CERTS[stage.slug];
  const cert = category?.items.find((item) => item.code === code);
  if (!cert) return undefined;
  return { cert, category, siblings: category.items.filter((item) => item.code !== code), stage };
}
