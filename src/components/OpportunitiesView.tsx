"use client";
import { useMemo, useState } from "react";
import {
  Opportunity,
  OPPORTUNITY_KIND_META,
  OPPORTUNITY_STATUS_META,
  CONFIDENCE_META,
  OpportunityKind,
  daysUntilDeadline,
  liveStatus,
} from "@/types/opportunity";
import {
  OPPORTUNITIES,
  actionableOpportunities,
  closedOpportunities,
} from "@/lib/opportunities-data";
import { format, parseISO } from "date-fns";

function fmt(iso?: string) {
  if (!iso) return null;
  try {
    return format(parseISO(iso), "dd MMM yyyy");
  } catch {
    return iso;
  }
}

/** Human countdown. The number is the whole point, so it gets the emphasis. */
function Deadline({ o, today }: { o: Opportunity; today: Date }) {
  const days = daysUntilDeadline(o, today);

  if (days === null) {
    return (
      <span className="rounded-full border border-sky-200 bg-sky-50 px-2 py-0.5 text-[10px] font-bold text-sky-700">
        No deadline
      </span>
    );
  }
  if (days < 0) {
    return (
      <span className="rounded-full border border-slate-300 bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-500">
        Closed {fmt(o.deadline)}
      </span>
    );
  }

  const urgent = days <= 7;
  const soon = days <= 21;
  return (
    <span
      className={`rounded-full border px-2 py-0.5 text-[10px] font-black ${
        urgent
          ? "animate-pulse border-red-300 bg-red-50 text-red-700"
          : soon
            ? "border-amber-200 bg-amber-50 text-amber-700"
            : "border-slate-200 bg-slate-50 text-slate-600"
      }`}
    >
      {days === 0 ? "Closes TODAY" : days === 1 ? "1 day left" : `${days} days left`}
    </span>
  );
}

function OpportunityCard({ o, today }: { o: Opportunity; today: Date }) {
  const kind = OPPORTUNITY_KIND_META[o.kind];
  const status = OPPORTUNITY_STATUS_META[liveStatus(o, today)];
  const conf = CONFIDENCE_META[o.confidence];
  const closed = liveStatus(o, today) === "closed";

  return (
    <article
      className={`flex flex-col rounded-xl border bg-white p-4 shadow-sm transition-shadow hover:shadow-md ${
        o.featured ? "border-indigo-300 ring-1 ring-indigo-200" : "border-slate-200"
      } ${closed ? "opacity-70" : ""}`}
    >
      <div className="mb-2 flex flex-wrap items-center gap-1.5">
        <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${kind.bg} ${kind.color} ${kind.border}`}>
          {kind.icon} {kind.label}
        </span>
        <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold ${status.bg} ${status.color} ${status.border}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
          {status.label}
        </span>
        <Deadline o={o} today={today} />
      </div>

      <h3 className="text-sm font-black leading-snug text-slate-900">{o.title}</h3>
      <p className="mt-0.5 text-[11px] text-slate-500">{o.organizer} · {o.location}</p>

      {o.value && (
        <p className="mt-2 text-sm font-black text-emerald-700">{o.value}</p>
      )}

      <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600">{o.summary}</p>

      <div className="mt-2.5 rounded-lg border border-slate-100 bg-slate-50 p-2">
        <p className="text-[9px] font-black uppercase tracking-wider text-slate-400">Who can apply</p>
        <p className="mt-0.5 text-[11px] leading-relaxed text-slate-600">{o.eligibility}</p>
      </div>

      {(o.deadline || o.eventDate) && (
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-500">
          {o.deadline && <span>🗓 Apply by {fmt(o.deadline)}</span>}
          {o.eventDate && o.eventDate !== o.deadline && <span>▶ Runs {fmt(o.eventDate)}</span>}
        </div>
      )}

      {/* Confidence is shown, never hidden — aggregators contradicted each other. */}
      {o.confidence !== "verified" && (
        <p
          title={conf.hint}
          className="mt-2 rounded border border-amber-200 bg-amber-50 px-2 py-1 text-[10px] leading-relaxed text-amber-800"
        >
          <strong>{conf.label}.</strong> {o.sourceNote ?? conf.hint}
        </p>
      )}

      <div className="mt-3 flex flex-wrap gap-1">
        {o.tags.map((t) => (
          <span key={t} className="rounded bg-slate-100 px-1.5 py-0.5 text-[9px] font-semibold text-slate-500">
            {t}
          </span>
        ))}
      </div>

      <a
        href={o.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-3 inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
          closed
            ? "bg-slate-100 text-slate-600 hover:bg-slate-200"
            : "bg-indigo-600 text-white hover:bg-indigo-700"
        }`}
      >
        {closed ? "See details (closed) ↗" : "Open official page ↗"}
      </a>
      <p className="mt-1.5 text-center text-[9px] text-slate-400">
        Checked {fmt(o.verifiedOn)}
      </p>
    </article>
  );
}

export default function OpportunitiesView() {
  const [kindFilter, setKindFilter] = useState<OpportunityKind | "all">("all");
  const [showClosed, setShowClosed] = useState(false);

  // Fixed per render pass so every countdown on the page agrees.
  const today = useMemo(() => new Date(), []);

  const open = useMemo(() => actionableOpportunities(), []);
  const closed = useMemo(() => closedOpportunities(), []);

  const list = useMemo(() => {
    const base = showClosed ? closed : open;
    return kindFilter === "all" ? base : base.filter((o) => o.kind === kindFilter);
  }, [open, closed, showClosed, kindFilter]);

  const urgent = open.filter((o) => {
    const d = daysUntilDeadline(o, today);
    return d !== null && d >= 0 && d <= 7;
  });

  const kindsPresent = useMemo(() => {
    const set = new Set<OpportunityKind>();
    for (const o of showClosed ? closed : open) set.add(o.kind);
    return [...set];
  }, [open, closed, showClosed]);

  return (
    <div>
      {/* Urgency banner — the feature's whole reason for existing. */}
      {urgent.length > 0 && !showClosed && (
        <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4">
          <h2 className="text-sm font-black text-red-900">
            ⏰ {urgent.length} {urgent.length === 1 ? "deadline" : "deadlines"} within 7 days
          </h2>
          <ul className="mt-2 space-y-1">
            {urgent.map((o) => {
              const d = daysUntilDeadline(o, today);
              return (
                <li key={o.id} className="flex items-baseline gap-2 text-xs text-red-800">
                  <span className="font-black">
                    {d === 0 ? "TODAY" : d === 1 ? "1 day" : `${d} days`}
                  </span>
                  <span className="truncate">
                    {o.title}
                    {o.value ? ` — ${o.value}` : ""}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Why this exists */}
      <div className="mb-5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="text-sm font-black text-slate-800">Opportunities, not just events</h2>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">
          Hackathons, grants, free cloud credits, accelerators and fellowships — things with an
          application deadline you can miss. These entries were researched from the web on{" "}
          <strong>7 Dec 2026</strong> and each links to the organiser&apos;s own page.
        </p>
        <p className="mt-2 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-[11px] leading-relaxed text-amber-800">
          <strong>Worth knowing:</strong> the <em>Build with Gemini XPRIZE</em> carried a
          $2,000,000 prize pool and closed on 17 Aug 2026. It is in the archive below. Deadlines
          are the thing worth tracking.
        </p>
      </div>

      {/* Controls */}
      <div className="mb-4 flex flex-wrap items-center gap-1.5">
        <button
          onClick={() => setShowClosed(false)}
          className={`rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
            !showClosed ? "border-indigo-600 bg-indigo-600 text-white" : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300"
          }`}
        >
          Open ({open.length})
        </button>
        <button
          onClick={() => setShowClosed(true)}
          className={`rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
            showClosed ? "border-slate-700 bg-slate-700 text-white" : "border-slate-200 bg-white text-slate-600 hover:border-slate-400"
          }`}
        >
          Missed / archive ({closed.length})
        </button>

        <span className="mx-1 h-4 w-px bg-slate-200" />

        <button
          onClick={() => setKindFilter("all")}
          className={`rounded-full border px-2.5 py-1 text-[11px] font-bold transition-colors ${
            kindFilter === "all" ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 bg-white text-slate-600 hover:border-slate-400"
          }`}
        >
          All types
        </button>
        {kindsPresent.map((k) => {
          const meta = OPPORTUNITY_KIND_META[k];
          const active = kindFilter === k;
          return (
            <button
              key={k}
              onClick={() => setKindFilter(k)}
              className={`rounded-full border px-2.5 py-1 text-[11px] font-bold transition-colors ${
                active ? "border-slate-900 bg-slate-900 text-white" : `${meta.bg} ${meta.color} ${meta.border} hover:opacity-80`
              }`}
            >
              {meta.icon} {meta.label}
            </button>
          );
        })}
      </div>

      {list.length === 0 ? (
        <p className="py-16 text-center text-sm text-slate-400">
          Nothing matches that filter.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {list.map((o) => (
            <OpportunityCard key={o.id} o={o} today={today} />
          ))}
        </div>
      )}

      <p className="mt-6 text-center text-[11px] leading-relaxed text-slate-400">
        {OPPORTUNITIES.length} opportunities tracked · researched 7 Dec 2026 · deadlines and
        amounts change, so always confirm on the organiser&apos;s page before applying.
      </p>
    </div>
  );
}
