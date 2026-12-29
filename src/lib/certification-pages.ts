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

const CERTIFICATION_STAGES: Record<string, CertificationStage> = {
  M1: MIDDLE_SCHOOL,
  M2: MIDDLE_SCHOOL,
  M3: MIDDLE_SCHOOL,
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
