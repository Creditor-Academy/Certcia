import { createFileRoute } from "@tanstack/react-router";
import { PathwaysPage } from "@/components/campus/PathwaysPage";
import { PATHWAYS_PAGE } from "@/lib/certily";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/pathways")({
  head: () =>
    pageHead({
      title: PATHWAYS_PAGE.seoTitle,
      description: PATHWAYS_PAGE.seoDescription,
      path: "/pathways",
    }),
  component: PathwaysPage,
});
