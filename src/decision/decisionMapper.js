import { slugifyLabel } from "../lib/routeHelpers";

function buildMatrix(payload = {}) {
  const branchLabel = payload?.branch_label ?? "";
  const pieces =
    typeof branchLabel === "string"
      ? branchLabel.split("→").map((part) => part.trim())
      : [];

  const domainLabel = pieces[0] ?? "Homeowners";
  const familyLabel = pieces[1] ?? "Filing Decision";

  const domainSlug = slugifyLabel(domainLabel);
  const familySlug = slugifyLabel(familyLabel);

  return {
    crumbs: [
      {
        label: domainLabel,
        href: `/${domainSlug}`,
      },
      {
        label: familyLabel,
        href: `/${domainSlug}/${familySlug}`,
      },
    ],
    branchLabel,
    branchKey: payload?.branch_key ?? "",
    seedId: payload?.seed_id ?? "",
    slug: payload?.slug ?? "",
    questionPattern: payload?.question_pattern ?? "",
    scenario: payload?.scenario ?? "",
    modifier: payload?.modifier ?? "",
  };
}

export function mapDecisionPayload(payload = {}) {
  return {
    hero: {
      question: payload?.hero?.question ?? payload?.title ?? "",
    },
    title: payload?.title ?? "",
    bottomLine: payload?.bottom_line ?? "",
    keyFactors: Array.isArray(payload?.key_factors) ? payload.key_factors : [],
    whatChangesTheAnswer: Array.isArray(payload?.what_changes_the_answer)
      ? payload.what_changes_the_answer
      : [],
    nextStep: {
      title: payload?.next_step?.title ?? "",
      body: payload?.next_step?.body ?? "",
    },
    exception: {
      title: payload?.exception?.title ?? "",
      body: payload?.exception?.body ?? "",
    },
    relatedQuestions: Array.isArray(payload?.related_questions)
      ? payload.related_questions.map((item) =>
          typeof item === "string"
            ? { title: item, slug: "" }
            : {
                title: item?.title ?? "",
                slug: item?.slug ?? "",
              }
        )
      : [],
    matrix: buildMatrix(payload),
  };
}