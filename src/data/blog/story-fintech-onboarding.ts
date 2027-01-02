import type { PortableTextBlock } from "@models/blog/blog";

/**
 * Helper constructing a Portable Text block with deterministic keys.
 */
function block(
  key: string,
  text: string,
  style: PortableTextBlock["style"] = "normal",
  listItem?: "bullet",
): PortableTextBlock {
  return {
    _key: key,
    _type: "block",
    style,
    listItem,
    children: [{ _key: `${key}-span`, _type: "span", text }],
  };
}

/**
 * Long-form 5W+1H storytelling narrative for the fintech onboarding essay.
 */
export const FINTECH_ONBOARDING_STORY: {
  readingTime: string;
  body: PortableTextBlock[];
} = {
  readingTime: "6 min read",
  body: [
    block(
      "fo-1",
      "During a mobile banking redesign sprint in South Jakarta, the product team handed me a funnel chart that looked baffling at first glance. Thousands of new customers downloaded the app, verified their phone numbers eagerly, and then vanished right before uploading their identity documents.",
    ),
    block(
      "fo-2",
      "The assumption inside the room was predictable: maybe the camera SDK was slow, or maybe users simply got bored. Yet when we sat beside twelve first-time customers during moderated sessions, nobody complained about speed. They paused, squinted at dense legal jargon, and quietly closed the app because they could not tell whether tapping Confirm would immediately open an account with hidden fees.",
    ),
    block("fo-h1", "Diagnosing Trust Anxiety Beyond Funnel Metrics", "h2"),
    block(
      "fo-3",
      "Analytics tell you the exact screen where users abandon a flow, but behavioral audits reveal the emotional trigger behind that exit. In regulated fintech and Islamic retail banking, users are not evaluating visual flair—they are weighing personal financial risk at every tap.",
    ),
    block(
      "fo-4",
      "Whenever an onboarding screen mixes promotional banners, unclear verification timelines, and ambiguous button labels, cognitive load spikes. Under uncertainty, human beings default to the safest action available: closing the app.",
    ),
    block(
      "fo-q1",
      "Clarity is the highest-converting trust signal in fintech. Remove ambiguity before adding another promotional banner.",
      "blockquote",
    ),
    block("fo-h2", "How We Rebuilt the Flow for Calm Completion", "h2"),
    block(
      "fo-5",
      "Instead of redesigning the visual skin first, we stripped the onboarding sequence down to single-intent steps and rewrote every piece of microcopy alongside compliance and engineering leads. Every step answered three unspoken questions before the user had to ask: how long this takes, why we need this data, and what happens next.",
    ),
    block(
      "fo-b1",
      "Decomposed multi-part KYC and account setup into focused single-intent screens with honest progress indicators.",
      "normal",
      "bullet",
    ),
    block(
      "fo-b2",
      "Standardized tabular numerals and plain-language fee summaries so balances, limits, and verification statuses scan effortlessly.",
      "normal",
      "bullet",
    ),
    block(
      "fo-b3",
      "Designed inline recovery states before happy paths—turning blurry ID scans and network timeouts into calm, guided retries instead of dead-end error modals.",
      "normal",
      "bullet",
    ),
    block("fo-h3", "Measurable Outcomes After Rollout", "h2"),
    block(
      "fo-6",
      "Once the revised onboarding shipped, task completion climbed from 68% to 91% and average completion time dropped by more than half. Just as importantly, customer support tickets around verification confusion fell sharply because the interface finally communicated with the same transparency users expect from a trusted advisor.",
    ),
  ],
};
