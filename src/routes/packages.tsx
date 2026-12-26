import { createFileRoute } from "@tanstack/react-router";
import { PackagesPage } from "@/components/campus/PackagesPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/packages")({
  head: () =>
    pageHead({
      title: "AI & Coding Course Packages and Enrolment | Certcia",
      description:
        "Buy one 20-hour certification, a bundle, a full category pathway or an annual pass. Flexible enrolment for families, learners and organisations.",
      path: "/packages",
    }),
  component: PackagesPage,
});
