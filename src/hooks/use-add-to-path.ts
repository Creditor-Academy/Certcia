import { useNavigate } from "@tanstack/react-router";
import type { CourseDetails } from "@/lib/courses";
import { findStageForCode, readDraft, writeDraft } from "@/lib/journey";

export function useAddToPath(course: CourseDetails) {
  const navigate = useNavigate();

  return () => {
    const draft = readDraft();
    const codes = draft.codes.includes(course.code) ? draft.codes : [...draft.codes, course.code];
    const bandId = findStageForCode(course.code)?.journey.bandId ?? draft.bandId;
    writeDraft({ ...draft, codes, bandId });
    navigate({
      to: "/learning/select",
      search: {
        band: bandId ?? undefined,
        codes: codes.join(","),
        step: "review",
      },
    });
  };
}
