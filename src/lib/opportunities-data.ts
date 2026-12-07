import { Opportunity } from "@/types/opportunity";

/**
 * REAL opportunities, researched from the web on 2026-12-07.
 *
 * Unlike the sample event list, these are genuine: each carries the
 * organiser's own URL where one could be identified, and a `confidence` field
 * recording how well the sources agreed.
 *
 * Research caveat worth preserving: aggregator sites contradicted each other
 * repeatedly — on deadlines, prize amounts, and whether a programme was open
 * at all. Entries marked "reported" or "conflicting" should be confirmed on
 * the official page before anyone commits time to them.
 *
 * ARCHIVE: closed entries are kept on purpose. The whole reason this feature
 * exists is that the Build with Gemini XPRIZE ($2M) closed unnoticed. Showing
 * what was missed, and when it reopens, is the point.
 */
export const OPPORTUNITIES: Opportunity[] = [
  // ---- Closing within days -------------------------------------------------
  {
    id: "agentic-ai-hackathon-2026",
    title: "Agentic AI Hackathon 2026",
    kind: "hackathon",
    organizer: "Proton Solutions (via Unstop)",
    value: "₹96,000 prize pool",
    deadline: "2026-12-10",
    eventDate: "2026-12-18",
    status: "open",
    eligibility: "Students, developers and researchers. No India-only restriction stated.",
    summary:
      "Online agentic-AI build sprint running 18–20 December. The clearest open hackathon in the current window — registration closes within days.",
    url: "https://unstop.com/hackathons",
    sourceNote:
      "Listed via startupgrantsindia.com. Registration page is on Unstop; confirm the exact listing there.",
    confidence: "reported",
    verifiedOn: "2026-12-07",
    location: "Online",
    tags: ["Agentic AI", "Hackathon", "Prize money"],
    featured: true,
  },
  {
    id: "devfest-gurugram-2026",
    title: "DevFest Gurugram 2026",
    kind: "conference",
    organizer: "GDG Gurugram",
    value: "Free to attend",
    eventDate: "2026-12-12",
    deadline: "2026-12-12",
    status: "open",
    eligibility: "Open to all developers.",
    summary:
      "GDG's year-end developer festival at Google's Gurugram office, 9:30 AM – 4:00 PM IST. Exactly the kind of local event this tracker exists for.",
    url: "https://gdg.community.dev/gdg-gurugram/",
    sourceNote:
      "Sources disagree: one listing says attendee registration had not opened, another calls it online. Organiser indicated registration opens on Commudle. Check before travelling.",
    confidence: "conflicting",
    verifiedOn: "2026-12-07",
    location: "Google Office, Gurugram",
    tags: ["GDG", "Google", "DevFest", "Free"],
    featured: true,
  },
  {
    id: "bootcamp-2027-iitm",
    title: "BootCamp 2027 — 6-Week Startup Accelerator",
    kind: "accelerator",
    organizer: "E-Cell, IIT Madras",
    value: "Free — no registration fee",
    deadline: "2026-12-13",
    eventDate: "2026-12-21",
    status: "open",
    eligibility: "Teams of 1–4. Startup at MVP or early stage (pre-seed / seed).",
    summary:
      "Online six-week accelerator running 21 Dec 2026 – 31 Jan 2027, run out of IIT Madras's E-Summit. No fee and no equity taken at application stage.",
    url: "https://ecell.iitm.ac.in/",
    sourceNote: "Listed on startupgrantsindia.com. Verify on the E-Cell site.",
    confidence: "reported",
    verifiedOn: "2026-12-07",
    location: "Online",
    tags: ["Accelerator", "Startup", "IIT Madras", "Free"],
    featured: true,
  },
  {
    id: "aicte-industry-fellowship-p2",
    title: "AICTE Industry Fellowship 2027 — Phase 2",
    kind: "fellowship",
    organizer: "AICTE",
    value: "Fellowship placement in industry",
    deadline: "2026-12-15",
    status: "open",
    eligibility: "Faculty members only — not open to independent developers.",
    summary:
      "Phase 2 applications for AICTE's industry fellowship, submitted through the official portal.",
    url: "https://ifp.aicte.gov.in/",
    confidence: "reported",
    verifiedOn: "2026-12-07",
    location: "India",
    tags: ["Fellowship", "Academia", "AICTE"],
  },
  {
    id: "istmbe-2027",
    title: "ISTMBE 2027 — International Conference",
    kind: "cfp",
    organizer: "DPG Institute of Technology & Management, Gurugram",
    value: "Conference presentation",
    deadline: "2026-12-15",
    eventDate: "2027-01-15",
    status: "open",
    eligibility:
      "Authors, delegates and participants. Abstract deadline (30 Sep 2026) has passed, so this is now delegate registration.",
    summary:
      "Hybrid academic conference in Gurugram. Registration is mandatory for all authors and delegates.",
    url: "https://dpgitm.ac.in/istmbe2027/",
    confidence: "verified",
    verifiedOn: "2026-12-07",
    location: "Gurugram (hybrid)",
    tags: ["Conference", "Academic", "Gurugram"],
  },

  // ---- Open, more runway ---------------------------------------------------
  {
    id: "central-india-hackathon-4",
    title: "Central India Hackathon 4.0",
    kind: "hackathon",
    organizer: "Central India Hackathon",
    value: "₹1,00,000 prize pool + goodies",
    deadline: "2026-12-28",
    status: "open",
    eligibility: "Open entry. Registration free; shortlisted teams pay ₹1,500 per team for the finale.",
    summary:
      "Free to enter with a six-figure rupee prize pool. Note the finale fee for shortlisted teams — it is not a fully free competition.",
    url: "https://www.insiderone.in/hackathons/online",
    sourceNote: "Found via hackathon aggregators; confirm the organiser's own page.",
    confidence: "reported",
    verifiedOn: "2026-12-07",
    location: "India",
    tags: ["Hackathon", "Prize money"],
  },
  {
    id: "enterprise-ai-summit-ggn-2027",
    title: "Enterprise AI Summit Gurugram 2027",
    kind: "conference",
    organizer: "Enterprise AI Summit",
    value: "Free registration",
    eventDate: "2027-01-13",
    deadline: "2027-01-13",
    status: "open",
    eligibility: "Open to all.",
    summary:
      "In-person enterprise AI summit at DLF CyberHub, 09:00–18:00 IST. Free registration via the organiser.",
    url: "https://allai.events/event/enterprise-ai-summit-gurugram-2027",
    confidence: "reported",
    verifiedOn: "2026-12-07",
    location: "DLF CyberHub, Gurugram",
    tags: ["AI", "Enterprise", "Gurugram", "Free"],
  },
  {
    id: "birac-big-2027",
    title: "BIRAC BIG Scheme — next call",
    kind: "grant",
    organizer: "BIRAC (Dept. of Biotechnology, Govt. of India)",
    value: "Up to ₹50 lakh (historic BIG grant size)",
    deadline: "2027-02-15",
    status: "upcoming",
    eligibility: "Early-stage biotech / deep-tech innovators and startups in India.",
    summary:
      "India's flagship biotech innovation grant. Calls open twice a year, around 1 January and 1 July, and typically stay open ~45 days — so the next window should open around 1 Jan 2027.",
    url: "https://birac.nic.in/",
    sourceNote:
      "Deadline is inferred from the stated twice-yearly cycle, not an announced date. Watch the BIRAC site from 1 January.",
    confidence: "conflicting",
    verifiedOn: "2026-12-07",
    location: "India",
    tags: ["Grant", "Biotech", "Deep tech", "Government"],
  },

  // ---- Always open ---------------------------------------------------------
  {
    id: "google-startups-cloud",
    title: "Google for Startups Cloud Program",
    kind: "credits",
    organizer: "Google Cloud",
    value: "$2,000 entry tier → up to $350,000 for funded AI startups",
    status: "rolling",
    eligibility:
      "Entry tier is broadly available. The largest tiers require VC backing or accelerator association.",
    summary:
      "The biggest cloud credit ceiling of the major providers for AI startups. Entry tier is self-serve; top tiers run through Google's partner network.",
    url: "https://cloud.google.com/startup",
    sourceNote:
      "Amounts vary across secondary sources ($2K–$350K over two years). Confirm your tier on the official page.",
    confidence: "conflicting",
    verifiedOn: "2026-12-07",
    location: "Global",
    tags: ["Cloud credits", "Google", "Startup", "AI"],
    featured: true,
  },
  {
    id: "aws-activate",
    title: "AWS Activate",
    kind: "credits",
    organizer: "Amazon Web Services",
    value: "Founders tier up to $5,000 · Portfolio tier up to $100K–$200K",
    status: "rolling",
    eligibility:
      "Founders tier is for self-funded startups. Portfolio tier needs an investor, accelerator or incubator in the AWS network.",
    summary:
      "The most accessible starting credits — the Founders tier needs no investor. Apply any time.",
    url: "https://aws.amazon.com/activate/",
    sourceNote:
      "Sources disagree on both tiers (Founders quoted as $1,000 and $5,000; Portfolio as $100K and $200K).",
    confidence: "conflicting",
    verifiedOn: "2026-12-07",
    location: "Global",
    tags: ["Cloud credits", "AWS", "Startup"],
  },
  {
    id: "microsoft-startups",
    title: "Microsoft for Startups Founders Hub",
    kind: "credits",
    organizer: "Microsoft",
    value: "$1,000 on joining, ~$5,000 after verification · up to $150K–$200K",
    status: "rolling",
    eligibility: "Open to join; larger tiers usually need a referral from Microsoft's investor network.",
    summary:
      "Azure credits plus OpenAI model access. Self-serve to start, partner referral for the larger tiers.",
    url: "https://www.microsoft.com/en-us/startups",
    sourceNote: "Microsoft's own pages have carried inconsistent figures; treat amounts as indicative.",
    confidence: "conflicting",
    verifiedOn: "2026-12-07",
    location: "Global",
    tags: ["Cloud credits", "Azure", "OpenAI", "Startup"],
  },
  {
    id: "gujarat-accel-grant",
    title: "Acceleration Enrolment Grant",
    kind: "grant",
    organizer: "Government of Gujarat",
    value: "Up to ₹3,00,000",
    status: "rolling",
    eligibility: "Startups enrolling in nationally or internationally recognised accelerator programmes.",
    summary:
      "Reimburses the cost of joining a recognised accelerator. Accepted on a rolling basis — unusual for a government grant.",
    url: "https://startup.gujarat.gov.in/",
    confidence: "reported",
    verifiedOn: "2026-12-07",
    location: "Gujarat, India",
    tags: ["Grant", "Government", "Accelerator"],
  },

  // ---- Archive: the ones that got away ------------------------------------
  {
    id: "gemini-xprize-2026",
    title: "Build with Gemini XPRIZE",
    kind: "competition",
    organizer: "Google DeepMind × XPRIZE",
    value: "$2,000,000 total — $500K first prize, $200K second, $100K × 3",
    deadline: "2026-08-17",
    status: "closed",
    eligibility: "Open globally to builders using the Gemini API.",
    summary:
      "The one that got away. Launched at Google I/O on 19 May 2026 and closed 17 Aug 2026. Build a real business with AI — the largest developer prize pool of the year.",
    url: "https://www.geminixprize.com/rules",
    sourceNote:
      "Kept on purpose as the worked example of why deadline tracking matters. Watch for a 2027 edition.",
    confidence: "verified",
    verifiedOn: "2026-12-07",
    location: "Global / Online",
    tags: ["Google", "Gemini", "XPRIZE", "Missed"],
  },
  {
    id: "gemini-3-hackathon-2026",
    title: "Gemini 3 Hackathon",
    kind: "hackathon",
    organizer: "Google DeepMind",
    value: "$100,000 total — $50K grand prize",
    deadline: "2026-02-09",
    status: "closed",
    eligibility: "Open to developers building on Gemini 3.",
    summary: "DeepMind's Gemini 3 launch hackathon. Closed in February 2026.",
    url: "https://deepmind.google/",
    confidence: "reported",
    verifiedOn: "2026-12-07",
    location: "Online",
    tags: ["Google", "Gemini", "Hackathon", "Missed"],
  },
  {
    id: "indiaai-fellowship-2627",
    title: "IndiaAI Fellowship 2026–27",
    kind: "fellowship",
    organizer: "IndiaAI (MeitY)",
    value: "Up to ₹1 lakh (UG/IDD), higher for postgraduate researchers",
    deadline: "2026-11-30",
    status: "closed",
    eligibility: "Undergraduate, IDD and postgraduate students in India.",
    summary:
      "Government-backed AI research fellowship. Closed 30 Nov 2026 — only a week before this record was made. Expect a 2027–28 cycle.",
    url: "https://indiaai.gov.in/",
    confidence: "reported",
    verifiedOn: "2026-12-07",
    location: "India",
    tags: ["Fellowship", "AI", "Government", "Missed"],
  },
];

/** Everything still actionable, soonest deadline first. */
export function actionableOpportunities(list: Opportunity[] = OPPORTUNITIES): Opportunity[] {
  return list
    .filter((o) => o.status !== "closed")
    .sort((a, b) => {
      // Rolling programmes have no deadline, so they sort last.
      if (!a.deadline && !b.deadline) return 0;
      if (!a.deadline) return 1;
      if (!b.deadline) return -1;
      return a.deadline.localeCompare(b.deadline);
    });
}

export function closedOpportunities(list: Opportunity[] = OPPORTUNITIES): Opportunity[] {
  return list
    .filter((o) => o.status === "closed")
    .sort((a, b) => (b.deadline ?? "").localeCompare(a.deadline ?? ""));
}
