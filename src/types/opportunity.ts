/**
 * Opportunities are not events.
 *
 * An event has a date you attend. An opportunity has a *deadline you miss* —
 * and missing it is irreversible. The Build with Gemini XPRIZE carried a $2M
 * prize pool and closed on 17 Aug 2026; anyone who found it on 18 Aug got
 * nothing. That asymmetry is why these get their own model, their own urgency
 * rules, and deadline-first sorting.
 */

export type OpportunityKind =
  | "hackathon"
  | "grant"
  | "credits"
  | "accelerator"
  | "fellowship"
  | "competition"
  | "conference"
  | "cfp"
  | "scholarship"
  | "sponsorship";

export type OpportunityStatus =
  /** Accepting applications, deadline known. */
  | "open"
  /** Deadline within a week. */
  | "closing-soon"
  /** No deadline — apply any time. */
  | "rolling"
  /** Announced, applications not yet open. */
  | "upcoming"
  /** Deadline passed. Kept deliberately: see ARCHIVE note below. */
  | "closed";

/**
 * How much we trust the details. Aggregator sites contradicted each other
 * constantly during research — on dates, prize amounts and even whether a
 * programme was open. Saying so is more useful than projecting false precision.
 */
export type Confidence = "verified" | "reported" | "conflicting";

export interface Opportunity {
  id: string;
  title: string;
  kind: OpportunityKind;
  organizer: string;
  /** What you get: prize pool, credit value, stipend. Free text — units vary. */
  value?: string;
  /** ISO date applications close. Absent for rolling programmes. */
  deadline?: string;
  /** ISO date the opportunity itself runs, when distinct from the deadline. */
  eventDate?: string;
  status: OpportunityStatus;
  /** Who can apply. */
  eligibility: string;
  summary: string;
  /** Official page. Always the organiser's own domain where one is known. */
  url: string;
  /** Where this came from, and anything that disagreed. */
  sourceNote?: string;
  confidence: Confidence;
  /** ISO date this record was last checked against the web. */
  verifiedOn: string;
  location: string;
  tags: string[];
  /** Surfaced above the fold. */
  featured?: boolean;
}

export const OPPORTUNITY_KIND_META: Record<
  OpportunityKind,
  { label: string; icon: string; color: string; bg: string; border: string }
> = {
  hackathon:   { label: "Hackathon",   icon: "👨‍💻", color: "text-fuchsia-700", bg: "bg-fuchsia-50", border: "border-fuchsia-200" },
  grant:       { label: "Grant",       icon: "💰", color: "text-emerald-700", bg: "bg-emerald-50", border: "border-emerald-200" },
  credits:     { label: "Free credits",icon: "☁️", color: "text-sky-700",     bg: "bg-sky-50",     border: "border-sky-200" },
  accelerator: { label: "Accelerator", icon: "🚀", color: "text-orange-700",  bg: "bg-orange-50",  border: "border-orange-200" },
  fellowship:  { label: "Fellowship",  icon: "🎓", color: "text-indigo-700",  bg: "bg-indigo-50",  border: "border-indigo-200" },
  competition: { label: "Competition", icon: "🏆", color: "text-amber-700",   bg: "bg-amber-50",   border: "border-amber-200" },
  conference:  { label: "Conference",  icon: "🎤", color: "text-blue-700",    bg: "bg-blue-50",    border: "border-blue-200" },
  cfp:         { label: "Call for papers", icon: "📝", color: "text-violet-700", bg: "bg-violet-50", border: "border-violet-200" },
  scholarship: { label: "Scholarship", icon: "📚", color: "text-teal-700",    bg: "bg-teal-50",    border: "border-teal-200" },
  sponsorship: { label: "Sponsorship", icon: "🤝", color: "text-rose-700",    bg: "bg-rose-50",    border: "border-rose-200" },
};

export const OPPORTUNITY_STATUS_META: Record<
  OpportunityStatus,
  { label: string; color: string; bg: string; border: string; dot: string }
> = {
  open:           { label: "Open",         color: "text-green-700",  bg: "bg-green-50",  border: "border-green-200",  dot: "bg-green-500" },
  "closing-soon": { label: "Closing soon", color: "text-red-700",    bg: "bg-red-50",    border: "border-red-200",    dot: "bg-red-500 animate-pulse" },
  rolling:        { label: "Always open",  color: "text-sky-700",    bg: "bg-sky-50",    border: "border-sky-200",    dot: "bg-sky-500" },
  upcoming:       { label: "Opens soon",   color: "text-amber-700",  bg: "bg-amber-50",  border: "border-amber-200",  dot: "bg-amber-500" },
  closed:         { label: "Closed",       color: "text-slate-500",  bg: "bg-slate-100", border: "border-slate-300",  dot: "bg-slate-400" },
};

export const CONFIDENCE_META: Record<Confidence, { label: string; hint: string }> = {
  verified: {
    label: "Verified",
    hint: "Details match the organiser's own page.",
  },
  reported: {
    label: "Reported",
    hint: "From a secondary source. Confirm on the official page before relying on it.",
  },
  conflicting: {
    label: "Sources disagree",
    hint: "Listings contradicted each other on dates or amounts. Check the official page first.",
  },
};

/** Days until the deadline. Negative once it has passed. */
export function daysUntilDeadline(o: Opportunity, today: Date): number | null {
  if (!o.deadline) return null;
  const d = new Date(`${o.deadline}T23:59:59+05:30`).getTime();
  return Math.ceil((d - today.getTime()) / 86_400_000);
}

/**
 * Status recomputed against the current date rather than trusted from the
 * record — a stored "open" silently becomes a lie the day the deadline passes.
 */
export function liveStatus(o: Opportunity, today: Date): OpportunityStatus {
  if (o.status === "rolling" || o.status === "upcoming") return o.status;
  const days = daysUntilDeadline(o, today);
  if (days === null) return o.status;
  if (days < 0) return "closed";
  if (days <= 7) return "closing-soon";
  return "open";
}
