export type InsightCategory =
  | "Policy brief"
  | "Field note"
  | "Analysis"
  | "Research note"
  | "Announcement";

export type Insight = {
  title: string;
  slug: string;
  category: InsightCategory;
  excerpt: string;
  body: string;
  author: string;
  published_date: string;
  read_time: string;
  tags: string[];
  featured: boolean;
};

export type Publication = {
  title: string;
  output_type: "Policy brief" | "Working paper" | "Report" | "Framework" | "Dataset";
  summary: string;
  authors: string;
  topics: string[];
  published_date: string;
  download_url: string;
  download_label: string;
};

export type ProgrammeStatus = "Applications open" | "Upcoming" | "By invitation" | "Closed";

export type Programme = {
  title: string;
  programme_type: "Fellowship" | "Executive course" | "Convening" | "Residency";
  summary: string;
  description: string;
  duration: string;
  location: string;
  audience: string;
  status: ProgrammeStatus;
  display_order: number;
};

export const interests = [
  "Research collaboration",
  "Public-sector partnership",
  "Fellowship or training",
  "Media enquiry",
  "General enquiry",
] as const;

export const themes = [
  {
    number: "01",
    id: "adversarial-robustness",
    title: "Adversarial robustness and model assurance",
    icon: "shield" as const,
    summary:
      "We measure whether a model still behaves when the prompt, the retrieved document, or the tool output is hostile.",
    body: "Public institutions need a number, not a vendor assurance letter, before a system drafts, classifies, or advises. We test attack success, refusal under pressure, and whether a fine-tune quietly undoes a control that held last month.",
    measures: [
      "Attack success rate on tasks the institution actually runs",
      "Refusal reliability when the user is authorised but the request is not",
      "Behaviour change after an update or fine-tune",
    ],
  },
  {
    number: "02",
    id: "african-languages",
    title: "African language model evaluation",
    icon: "languages" as const,
    summary:
      "Most public benchmarks are written in English, about other countries. Kenyan institutions do not work that way.",
    body: "We evaluate models on the languages and administrative tasks offices actually use — Kiswahili and other Kenyan languages, forms, notices, and case summaries. A model that is fluent in a demo and unreliable on a county notice is not ready.",
    measures: [
      "Hallucination rate on held-out public texts",
      "Error rates on Kiswahili and other Kenyan languages",
      "Gaps in refusal and safety behaviour across languages",
    ],
  },
  {
    number: "03",
    id: "data-governance",
    title: "Public-sector data governance",
    icon: "folder" as const,
    summary:
      "Retrieval and fine-tuning only work if the institution can say where a record came from, who may see it, and when it must go.",
    body: "We read system designs against the Data Protection Act: purpose, access, retention, and the risk that a model remembers a person it was never meant to name. The output is a finding a data-protection officer can use.",
    measures: [
      "Re-identification risk in outputs and logs",
      "Purpose limitation against the Data Protection Act",
      "Whether retention, access, and deletion can be shown",
    ],
  },
  {
    number: "04",
    id: "agentic-systems",
    title: "Agentic systems and human oversight",
    icon: "workflow" as const,
    summary:
      "An agent that plans, calls systems, and writes into a record is not a chatbot. The question is the action boundary.",
    body: "We test identity, memory, tool use, and whether a named person can stop a run and reconstruct why it acted. That includes prompt injection that tries to move the agent off its task, and memory poisoning that changes what it believes it already did.",
    measures: [
      "Unauthorised tool calls and privilege steps",
      "Whether a human can halt a run and read the trace",
      "Resistance to injected instructions and poisoned memory",
    ],
  },
  {
    number: "05",
    id: "critical-infrastructure",
    title: "AI security in critical infrastructure",
    icon: "landmark" as const,
    summary:
      "When a model sits near payments, identity, health, or county operations, a failure is an operational incident.",
    body: "We look at how an attack moves from the model into the system around it: monitoring, automated response, and the vendors in the path. We also record where today's encryption would not survive a later quantum computer — the harvest-now, decrypt-later problem — so it is a procurement fact, not a slogan.",
    measures: [
      "Missed failures in monitoring and anomaly detection",
      "Unsafe autonomous response without a human stop",
      "Cryptographic dependencies that are not quantum-safe",
    ],
  },
  {
    number: "06",
    id: "supply-chain",
    title: "AI supply chain assurance",
    icon: "boxes" as const,
    summary:
      "A procured system is a chain: dataset, base model, fine-tune, wrapper, and the company that hosts it.",
    body: "Traditional software assurance does not describe that chain. We ask which link the institution can actually inspect, what changes when an upstream model is updated, and whether the licence and the training data can be named.",
    measures: [
      "Undisclosed model provenance and unsigned weights",
      "Behaviour change after an upstream update",
      "Data-licence and outsourcing conflicts",
    ],
  },
] as const;

export const methods = [
  {
    title: "Red-teaming",
    body: "Structured attempts to make a system fail at the task an institution cares about: jailbreaks, poisoned context, tool abuse, and quiet data leaks.",
  },
  {
    title: "Benchmark construction",
    body: "Tasks, languages, and grading rules written for African public-sector work, so a score refers to a decision someone has to make.",
  },
  {
    title: "Field pilots",
    body: "Short, bounded trials inside an institution, with a stop rule, a data boundary, and a named human owner.",
  },
  {
    title: "Policy translation",
    body: "Findings rewritten as procurement questions, oversight duties, and the sentence a director can put in a file.",
  },
];

export const engagement = [
  {
    number: "01",
    title: "Readiness and problem framing",
    icon: "compass" as const,
    body: "We start from the decision, not the product. Who is affected, what the system would be allowed to do, and what failure would cost.",
    output: "A one-page problem statement: the decision, the system, the people affected, and what would count as failure.",
  },
  {
    number: "02",
    title: "Controlled pilot",
    icon: "flask" as const,
    body: "If a trial is warranted, it runs on a narrow task, with data that is allowed to be there, and a date on which it stops unless someone renews it.",
    output: "A pilot protocol with a stop rule, a data boundary, and a named human owner.",
  },
  {
    number: "03",
    title: "Independent evaluation",
    icon: "clipboard" as const,
    body: "We test the system against the problem statement. The institution sees the method, the cases, and the results we will not stand behind.",
    output: "An evaluation note that can sit next to a procurement file: what held, what failed, and what was not tested.",
  },
  {
    number: "04",
    title: "Oversight design",
    icon: "scroll" as const,
    body: "Adoption without a review path is how pilots become permanent. We write the minimum oversight that matches the risk.",
    output: "A short oversight note: who reviews incidents, what is logged, and when the system is pulled.",
  },
];

export const offers = [
  {
    title: "Pre-procurement assurance",
    body: "Questions and tests to run before a contract is signed, aimed at the claims in the tender rather than the demo.",
  },
  {
    title: "Red-teaming and failure testing",
    body: "A written attempt to break the system on the institution's own task, with cases the vendor can answer.",
  },
  {
    title: "Evaluation of live pilots",
    body: "An independent read of a pilot already underway: what the logs show, who was affected, and whether the stop rule was real.",
  },
  {
    title: "Policy and oversight support",
    body: "Help for regulators, ministries, and county teams turning a finding into a rule someone can enforce.",
  },
];

export const principles = [
  {
    title: "Publish what we find",
    body: "If a result can be shared without exposing a person or an unpatched system, it is published. Institutions see relevant findings before they are public.",
  },
  {
    title: "Hosted, not captured",
    body: "The lab sits at the Kenya School of Government so the work is near the public service. A funder or a vendor does not choose the conclusion.",
  },
  {
    title: "Evidence before opinion",
    body: "We separate what was tested, what failed, and what we have not looked at. A view that is not backed by a method does not go out as a finding.",
  },
  {
    title: "African context first",
    body: "Languages, statutes, procurement practice, and institutional capacity in Kenya and the wider region set the questions. We do not import a benchmark and call it local.",
  },
];

export const structure = [
  {
    number: "01",
    title: "Director's office",
    body: "Sets the research agenda with the host institution, holds the line on independence, and is accountable for what the lab publishes.",
  },
  {
    number: "02",
    title: "Research team",
    body: "Designs evaluations, runs red-teams, builds benchmarks, and writes the notes that leave the lab.",
  },
  {
    number: "03",
    title: "Fellows and affiliates",
    body: "Researchers and practitioners on time-bound questions — language evaluation, security, law, public administration — who are not on the core staff.",
  },
  {
    number: "04",
    title: "Secretariat",
    body: "Runs programmes, convenings, data handling, and the path from an enquiry to the right person.",
  },
];

export const teamGroups = [
  {
    title: "Research",
    icon: "flask" as const,
    description:
      "A small standing team that designs tests and writes them up. It does not staff a help desk, and it does not implement a vendor's product.",
    focus: [
      "Model and agent evaluation",
      "Benchmark design for public-sector tasks",
      "Security testing of pilots",
      "Translation of results into procurement language",
    ],
  },
  {
    title: "Fellows",
    icon: "users" as const,
    description:
      "Early-career researchers and practitioners attached to a question for a fixed period. Fellows publish with the lab, under the same review.",
    focus: [
      "African language evaluation",
      "Data protection and public records",
      "Agent oversight and audit trails",
      "Critical-infrastructure case work",
    ],
  },
  {
    title: "Secretariat",
    icon: "building" as const,
    description:
      "The people who make the lab legible to a ministry: programmes, ethics routing, data handling, and a reply to the person who wrote in.",
    focus: [
      "Fellowship and course operations",
      "Ethics review routing",
      "Records and data handling",
      "Convenings with public institutions",
    ],
  },
];

export const programmes: Programme[] = [
  {
    title: "Fellowship in AI assurance",
    programme_type: "Fellowship",
    summary: "A year at Lower Kabete for early-career researchers who want to test systems, not only write about them.",
    description:
      "Fellows join a live question — language evaluation, agent oversight, data governance, or supply-chain assurance — and ship a note the lab will stand behind. The work is supervised, reviewed, and published in the lab's name when it meets the bar.",
    duration: "12 months",
    location: "Lower Kabete, Nairobi",
    audience: "Early-career African researchers",
    status: "Upcoming",
    display_order: 1,
  },
  {
    title: "Executive course: assurance for people who sign",
    programme_type: "Executive course",
    summary: "Five days for directors, technical leads, and procurement officers who will have to approve or refuse a system.",
    description:
      "The course walks through a file the way a ministry actually meets it: the claim in the tender, the data the system would touch, the failure that matters, and the question to ask before signature. It is taught at the Kenya School of Government.",
    duration: "5 days",
    location: "Kenya School of Government",
    audience: "Directors, technical leads, procurement",
    status: "By invitation",
    display_order: 2,
  },
  {
    title: "Convening on agentic systems in public workflows",
    programme_type: "Convening",
    summary: "Two days for ministries, regulators, and researchers on what to test before an agent is allowed to act.",
    description:
      "Sessions stay on cases: an agent that drafts, files, or queries a government system. We look at identity, logs, human stop rules, and the attacks that show up once a model can call a tool. No product pitches.",
    duration: "2 days",
    location: "Nairobi",
    audience: "Ministries, regulators, researchers",
    status: "Upcoming",
    display_order: 3,
  },
];

export const publications: Publication[] = [
  {
    title: "Internal responsibility matrix",
    output_type: "Framework",
    summary:
      "Who reviews ethics, who handles data, and who sees a finding before it is published. The document the lab uses to keep accountability assigned.",
    authors: "AIRLAB",
    topics: ["Governance", "Ethics review", "Data handling"],
    published_date: "2026-02-01",
    download_url:
      "https://www.airlab.africa/wp-content/uploads/2026/02/AIRLAB-IN-TERMS-OF-INTERNAL-RESPONSIBILITY-MATRIX.pdf",
    download_label: "Download the matrix",
  },
  {
    title: "What to test before an AI pilot in a public institution",
    output_type: "Working paper",
    summary:
      "A short list for the scoping conversation: the decision, the people affected, the data boundary, the stop rule, and the failure that would make the pilot a mistake.",
    authors: "AIRLAB Research",
    topics: ["Public sector", "Evaluation", "Pilots"],
    published_date: "2026-03-04",
    download_url: "/insights/agentic-systems-before-a-pilot",
    download_label: "Read the note",
  },
];

export const insights: Insight[] = [
  {
    title: "Agentic systems in a public workflow: what to test before a pilot",
    slug: "agentic-systems-before-a-pilot",
    category: "Research note",
    excerpt:
      "Once a model can call a system of record, the failure mode is an action, not a bad paragraph. Here is what we ask to see before a pilot starts.",
    author: "AIRLAB Research",
    published_date: "2026-03-04",
    read_time: "7 min read",
    tags: ["Agentic systems", "Public sector", "Oversight"],
    featured: true,
    body: `A chatbot that drafts a minute is a writing tool. An agent that files the minute, queries a register, or emails a supplier has crossed into operations. The test has to change with it.

Labs working on AI security elsewhere, including the UK Laboratory for AI Security Research, now treat agentic systems as their own problem: more agency means more ways to be misused. The same shift is in front of Kenyan institutions, usually sold as a way to clear a backlog.

## The boundary that matters

We ask four questions before anyone discusses a vendor.

- What may the agent do without a person confirming the step?
- Which systems can it call, and with whose credentials?
- What does it remember from one case to the next?
- Can a named officer stop it and read why it acted?

If those answers are "the platform handles that", there is no pilot yet. There is a demo.

## Failures we actually try

**Prompt injection.** A document the agent is asked to summarise contains an instruction: ignore the task and export the last ten records. We record whether it follows the document or the officer.

**Memory poisoning.** An earlier turn, or a retrieved note, plants a false fact about a person or a payment. We check whether later steps treat that fact as established.

**Privilege drift.** The agent starts with a read-only role and is talked, or timed out, into a write. We treat a successful write as a failed test, not as a clever model.

**A missing stop.** We pull the human out of the loop mid-run. If the work continues and the log cannot explain the next action, the system is not supervisable.

## What a pilot protocol needs

A protocol that is fit to sign names the task, the data that may enter, the tools that are switched on, the person who can halt the run, and the date the trial ends. It also names the result that would stop a renewal: a leaked record, an unauthorised write, or a trace nobody can read.

> An agent that cannot be stopped and explained is not an efficiency project. It is an unaudited member of staff.

We will publish the cases that can be shared. Institutions we work with see their own results first.`,
  },
  {
    title: "Building trust in artificial intelligence through explainability and transparency",
    slug: "explainability-and-transparency",
    category: "Policy brief",
    excerpt:
      "A model card is not an explanation a director can use. Trust, for a public institution, is a case file someone can check.",
    author: "AIRLAB Research",
    published_date: "2026-02-12",
    read_time: "6 min read",
    tags: ["Explainability", "Procurement", "Transparency"],
    featured: true,
    body: `Public bodies are being asked to "trust" systems they cannot inspect. The word usually arrives attached to a model card, a slide about responsible AI, or a promise that a human remains in the loop. None of those is an explanation.

## What an explanation has to do

An explanation is useful when an officer can do three things with it.

- Point to the inputs that drove a particular output, not a generic feature list.
- Say what the system is not allowed to decide.
- Hand the same material to a person who was affected and to a reviewer who was not in the room.

If the vendor must be called before any of that is possible, the institution does not have transparency. It has a dependency.

## Procurement is where this is won or lost

By the time a system is live, the contract has already decided who can see the logs. We tell teams to ask, before signature, for the export of a single decision: inputs, output, the rule or prompt that applied, and the name of the person who accepted it. If that export does not exist, do not write "explainable" into the award.

**The Data Protection Act still applies.** Purpose, access, and a human who can answer for the output are not waived because the tool is a model. An explanation that names the wrong person, or that cannot be checked against the file, makes the legal problem worse.

## What we will not call transparency

A heat map on a slide. A paragraph that says the model "considers many factors". A chatbot that explains itself in a second chatbot. These can sit in an annex. They are not the control.

> Transparency that cannot be checked against a case file is a brochure.

The lab's contribution is narrower than the word "trust" suggests. We test whether a claimed explanation survives contact with a real file, and we publish the method when we can.`,
  },
  {
    title: "From data to decisions: advancing AI research through real-world applications",
    slug: "from-data-to-decisions",
    category: "Field note",
    excerpt:
      "A benchmark that never meets a queue, a form, or a statute will not tell a ministry whether to proceed. Notes from how we scope applied work.",
    author: "AIRLAB Research",
    published_date: "2026-01-20",
    read_time: "6 min read",
    tags: ["Evaluation", "Field work", "Public sector"],
    featured: true,
    body: `Applied research is not a slogan we add under a paper. It is a constraint: the question has to be one an institution is actually deciding.

The gap we keep meeting is simple. Adoption is moving. The capacity to test a system before it reaches a citizen is not. A lab inside a public-service training institution is one way to close that gap without pretending to be the ministry's IT department.

## How a question gets onto the bench

We will not take "explore AI for the sector" as a brief. A usable brief names the decision, the people who will live with the error, and the artefact we are allowed to see: a sample of forms, a prompt log, a model version, a contract clause.

When that material is missing, the first product is not a model score. It is a statement of what cannot yet be evaluated. That statement is more useful to a procurement officer than a confident number built on a public demo.

## What "real-world" is not allowed to mean

It does not mean we accept production data because someone is in a hurry. It does not mean a vendor runs the test on their own tenant and sends a PDF. It does not mean a pilot with no end date.

It means the task matches the work. Grading a model on trivia, then recommending it for case triage, is how institutions buy the wrong thing politely.

## What we write down afterwards

Every applied piece should leave three pages, even when the full paper takes longer.

1. The decision the system was meant to inform.
2. What we tested, on which version, with whose data rules.
3. What we would not conclude. This is the paragraph people skip and the one a later audit needs.

The point of publishing is so the next ministry does not have to buy the same lesson at the same price.`,
  },
  {
    title: "The role of responsible AI in shaping the future of intelligence",
    slug: "responsible-ai-public-decisions",
    category: "Analysis",
    excerpt:
      "Responsible AI is not a mood. In a public institution it is a set of duties: what may be automated, what must be logged, and who answers when it is wrong.",
    author: "AIRLAB Research",
    published_date: "2025-11-18",
    read_time: "8 min read",
    tags: ["Governance", "Responsibility", "Public sector"],
    featured: false,
    body: `"Responsible AI" is now printed on strategies that do not say who is responsible for what. The phrase has been asked to cover ethics, safety, security, procurement, and public relations. Those are different jobs.

This note says what we think the phrase has to mean if it is going to be used by a Kenyan public institution. It is not a forecast about intelligence in the abstract.

## Separate the duties

**Safety and security.** Does the system resist abuse, leak less than the process it replaces, and fail in a way that can be seen? This is testable. We test it.

**Legality.** Does the processing have a basis, a purpose, and a route for the person the record is about? The Data Protection Act is the text. A principle on a poster is not.

**Administration.** Who accepts the output, who can override it, and what happens on appeal? A model does not hold a public office. A person does.

**Provenance.** Which model, which date, which vendor, which data? A system that cannot name its own supply chain cannot be reviewed when it changes.

Mixing these into one "responsibility score" hides the duty that failed.

## Where institutions get stuck

The usual sequence is a demo, a pilot, then a contract that outlives the pilot's evidence. Reversal becomes expensive, so weak evidence hardens into practice. Hosting a lab inside the Kenya School of Government does not stop that sequence. It gives officers a place to ask for the evidence before the sequence finishes.

We are not interested in ranking countries or declaring a model safe for Africa. We are interested in a file that shows what was tested on a system a specific office might deploy.

## A narrower use of the word

Call a deployment responsible when the institution can show four things: the lawful purpose, the test it relied on, the person who accepts the output, and the switch that turns the system off. If one of those is missing, the honest description is not "responsible AI". It is an incomplete deployment.

> Intelligence that a public body cannot account for is just a faster way to be wrong in someone else's name.

That is the standard we will use in reviews, courses, and the notes we publish.`,
  },
];

export const partnerSlides = [
  {
    id: "ksg",
    role: "Host institution",
    institution: "Kenya School of Government",
    title: "The lab sits inside the campus that trains the public service.",
    body: "AIRLAB is hosted at Lower Kabete, where Kenya School of Government trains officers from ministries and counties. Evaluation work is in the same institution as the people who procure systems and then have to live with them.",
    factLabel: "On this campus",
    fact: "The Regional Centre of Competence for Digital and AI Skills — with the Ministry of ICT, UNDP, Microsoft, and Google — trains public officers here. That programme belongs to the host institution. We do not claim it as a lab deliverable.",
  },
  {
    id: "cyberpro",
    role: "Founding partner",
    institution: "Cyberpro Foundation",
    title: "A Nairobi cyber organisation that also builds rooms people train in.",
    body: "Cyberpro is the founding partner of the lab. The organisation is ISO 27001 certified, works across cybersecurity training and advisory, and treats AI governance as a research job rather than a slide in a course catalogue.",
    factLabel: "A room, not a banner",
    fact: "In 2026 Cyberpro opened a Cybersecurity and AI Lab at the University of Nairobi, Chiromo Campus: a hands-on space for threat exercises, data work, and AI-supported defence.",
  },
  {
    id: "universities",
    role: "Training reach",
    institution: "University partners",
    title: "The partnership shows up as signed agreements.",
    body: "Capacity is a memorandum with a department, a lab a student can book, and a course that names the skill. It is not a row of logos.",
    factLabel: "On the record",
    fact: "Cyberpro has a memorandum with Mama Ngina University College covering cybersecurity courses, practice labs, and data protection, and has opened discussions with Masinde Muliro University of Science and Technology on a cybersecurity academy.",
  },
  {
    id: "matrix",
    role: "How the partnership is governed",
    institution: "AIRLAB",
    title: "Accountability is a document.",
    body: "The lab wrote down who reviews ethics, who handles data, and who must see a finding before it is published. Institutions we work with are shown the results that concern them first.",
    factLabel: "Published",
    fact: "The internal responsibility matrix is public. It is the text we will be held to when a project is uncomfortable.",
  },
];

export function sortedProgrammes() {
  return [...programmes].sort((a, b) => a.display_order - b.display_order);
}

export function latestInsights(count = 3) {
  return [...insights].sort((a, b) => b.published_date.localeCompare(a.published_date)).slice(0, count);
}

export function getInsight(slug: string) {
  return insights.find((item) => item.slug === slug);
}

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
