import { createFileRoute } from "@tanstack/react-router";
import { HowItWorksPage } from "@/components/campus/HowItWorksPage";
import { HOW_IT_WORKS_PAGE } from "@/lib/certily";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/how-it-works")({
  head: () =>
    pageHead({
      title: HOW_IT_WORKS_PAGE.seoTitle,
      description: HOW_IT_WORKS_PAGE.seoDescription,
      path: "/how-it-works",
    }),
  component: HowItWorksPage,
});
