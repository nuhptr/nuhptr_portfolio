import type { PricingFaqItem } from "@models/pricing/pricing";

/**
 * Concise answers to common client questions covering invoicing, revisions, and IP ownership.
 */
export const FREELANCE_PRICING_FAQS: readonly PricingFaqItem[] = [
  {
    question: "How do payment terms and currency invoicing work?",
    answer:
      "Invoices can be settled in IDR (local bank transfer) or USD (Wise / international wire). Fixed-scope sprints require 50% upfront to reserve your slot and 50% upon final handoff; retainers are billed monthly in advance.",
  },
  {
    question: "How many revision rounds are included?",
    answer:
      "Each fixed-scope engagement includes two structured revision cycles per milestone. Because we align on flows and direction early via async Loom reviews, surprises are rare.",
  },
  {
    question: "How do we communicate across different timezones?",
    answer:
      "Based in Jakarta (WIB / UTC+7), I work async-first with global remote teams via Slack, Linear, and Loom, paired with overlapping weekly sync windows for APAC, EU, and US teams.",
  },
  {
    question: "Who owns the Figma files and source code after completion?",
    answer:
      "Upon final payment, 100% of intellectual property—including Figma libraries, brand assets, tokens, and frontend code—transfers directly to your organization.",
  },
  {
    question: "Can you sign an NDA before we share product details?",
    answer:
      "Yes. Mutual NDAs are signed prior to discovery, and confidential work is never published in my portfolio without explicit written approval.",
  },
];
