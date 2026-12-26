import { createFileRoute } from "@tanstack/react-router";
import { SchoolsOrganisationsPage } from "@/components/school/SchoolsOrganisationsPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/schoolsorganisations")({
  head: () =>
    pageHead({
      title: "AI & Coding Programmes for Schools and Teams | Certily",
      description:
        "Bring curriculum-aligned AI and coding certifications to your school, or upskill teams with practical AI training. Annual passes and cohort plans.",
      path: "/schoolsorganisations",
      appendSiteName: false,
    }),
  component: SchoolsOrganisationsPage,
});
