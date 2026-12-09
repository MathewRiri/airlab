import { i as __toESM } from "../_runtime.mjs";
import { J as notFound, S as require_jsx_runtime, Y as require_react, _ as lazyRouteComponent, b as Link, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, p as useRouterState, v as createFileRoute, x as useRouter, y as createRootRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { T as ArrowDown, i as TriangleAlert, l as Menu, t as X, w as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/content-Cg-q8tQ8.js
var interests = [
	"Research collaboration",
	"Public-sector partnership",
	"Fellowship or training",
	"Media enquiry",
	"General enquiry"
];
var themes = [
	{
		number: "01",
		id: "adversarial-robustness",
		title: "Adversarial robustness and model assurance",
		icon: "shield",
		summary: "We measure whether a model still behaves when the prompt, the retrieved document, or the tool output is hostile.",
		body: "Public institutions need a number, not a vendor assurance letter, before a system drafts, classifies, or advises. We test attack success, refusal under pressure, and whether a fine-tune quietly undoes a control that held last month.",
		measures: [
			"Attack success rate on tasks the institution actually runs",
			"Refusal reliability when the user is authorised but the request is not",
			"Behaviour change after an update or fine-tune"
		]
	},
	{
		number: "02",
		id: "african-languages",
		title: "African language model evaluation",
		icon: "languages",
		summary: "Most public benchmarks are written in English, about other countries. Kenyan institutions do not work that way.",
		body: "We evaluate models on the languages and administrative tasks offices actually use — Kiswahili and other Kenyan languages, forms, notices, and case summaries. A model that is fluent in a demo and unreliable on a county notice is not ready.",
		measures: [
			"Hallucination rate on held-out public texts",
			"Error rates on Kiswahili and other Kenyan languages",
			"Gaps in refusal and safety behaviour across languages"
		]
	},
	{
		number: "03",
		id: "data-governance",
		title: "Public-sector data governance",
		icon: "folder",
		summary: "Retrieval and fine-tuning only work if the institution can say where a record came from, who may see it, and when it must go.",
		body: "We read system designs against the Data Protection Act: purpose, access, retention, and the risk that a model remembers a person it was never meant to name. The output is a finding a data-protection officer can use.",
		measures: [
			"Re-identification risk in outputs and logs",
			"Purpose limitation against the Data Protection Act",
			"Whether retention, access, and deletion can be shown"
		]
	},
	{
		number: "04",
		id: "agentic-systems",
		title: "Agentic systems and human oversight",
		icon: "workflow",
		summary: "An agent that plans, calls systems, and writes into a record is not a chatbot. The question is the action boundary.",
		body: "We test identity, memory, tool use, and whether a named person can stop a run and reconstruct why it acted. That includes prompt injection that tries to move the agent off its task, and memory poisoning that changes what it believes it already did.",
		measures: [
			"Unauthorised tool calls and privilege steps",
			"Whether a human can halt a run and read the trace",
			"Resistance to injected instructions and poisoned memory"
		]
	},
	{
		number: "05",
		id: "critical-infrastructure",
		title: "AI security in critical infrastructure",
		icon: "landmark",
		summary: "When a model sits near payments, identity, health, or county operations, a failure is an operational incident.",
		body: "We look at how an attack moves from the model into the system around it: monitoring, automated response, and the vendors in the path. We also record where today's encryption would not survive a later quantum computer — the harvest-now, decrypt-later problem — so it is a procurement fact, not a slogan.",
		measures: [
			"Missed failures in monitoring and anomaly detection",
			"Unsafe autonomous response without a human stop",
			"Cryptographic dependencies that are not quantum-safe"
		]
	},
	{
		number: "06",
		id: "supply-chain",
		title: "AI supply chain assurance",
		icon: "boxes",
		summary: "A procured system is a chain: dataset, base model, fine-tune, wrapper, and the company that hosts it.",
		body: "Traditional software assurance does not describe that chain. We ask which link the institution can actually inspect, what changes when an upstream model is updated, and whether the licence and the training data can be named.",
		measures: [
			"Undisclosed model provenance and unsigned weights",
			"Behaviour change after an upstream update",
			"Data-licence and outsourcing conflicts"
		]
	}
];
var methods = [
	{
		title: "Red-teaming",
		body: "Structured attempts to make a system fail at the task an institution cares about: jailbreaks, poisoned context, tool abuse, and quiet data leaks."
	},
	{
		title: "Benchmark construction",
		body: "Tasks, languages, and grading rules written for African public-sector work, so a score refers to a decision someone has to make."
	},
	{
		title: "Field pilots",
		body: "Short, bounded trials inside an institution, with a stop rule, a data boundary, and a named human owner."
	},
	{
		title: "Policy translation",
		body: "Findings rewritten as procurement questions, oversight duties, and the sentence a director can put in a file."
	}
];
var engagement = [
	{
		number: "01",
		title: "Readiness and problem framing",
		icon: "compass",
		body: "We start from the decision, not the product. Who is affected, what the system would be allowed to do, and what failure would cost.",
		output: "A one-page problem statement: the decision, the system, the people affected, and what would count as failure."
	},
	{
		number: "02",
		title: "Controlled pilot",
		icon: "flask",
		body: "If a trial is warranted, it runs on a narrow task, with data that is allowed to be there, and a date on which it stops unless someone renews it.",
		output: "A pilot protocol with a stop rule, a data boundary, and a named human owner."
	},
	{
		number: "03",
		title: "Independent evaluation",
		icon: "clipboard",
		body: "We test the system against the problem statement. The institution sees the method, the cases, and the results we will not stand behind.",
		output: "An evaluation note that can sit next to a procurement file: what held, what failed, and what was not tested."
	},
	{
		number: "04",
		title: "Oversight design",
		icon: "scroll",
		body: "Adoption without a review path is how pilots become permanent. We write the minimum oversight that matches the risk.",
		output: "A short oversight note: who reviews incidents, what is logged, and when the system is pulled."
	}
];
var offers = [
	{
		title: "Pre-procurement assurance",
		body: "Questions and tests to run before a contract is signed, aimed at the claims in the tender rather than the demo."
	},
	{
		title: "Red-teaming and failure testing",
		body: "A written attempt to break the system on the institution's own task, with cases the vendor can answer."
	},
	{
		title: "Evaluation of live pilots",
		body: "An independent read of a pilot already underway: what the logs show, who was affected, and whether the stop rule was real."
	},
	{
		title: "Policy and oversight support",
		body: "Help for regulators, ministries, and county teams turning a finding into a rule someone can enforce."
	}
];
var principles = [
	{
		title: "Publish what we find",
		body: "If a result can be shared without exposing a person or an unpatched system, it is published. Institutions see relevant findings before they are public."
	},
	{
		title: "Hosted, not captured",
		body: "The lab sits at the Kenya School of Government so the work is near the public service. A funder or a vendor does not choose the conclusion."
	},
	{
		title: "Evidence before opinion",
		body: "We separate what was tested, what failed, and what we have not looked at. A view that is not backed by a method does not go out as a finding."
	},
	{
		title: "African context first",
		body: "Languages, statutes, procurement practice, and institutional capacity in Kenya and the wider region set the questions. We do not import a benchmark and call it local."
	}
];
var structure = [
	{
		number: "01",
		title: "Director's office",
		body: "Sets the research agenda with the host institution, holds the line on independence, and is accountable for what the lab publishes."
	},
	{
		number: "02",
		title: "Research team",
		body: "Designs evaluations, runs red-teams, builds benchmarks, and writes the notes that leave the lab."
	},
	{
		number: "03",
		title: "Fellows and affiliates",
		body: "Researchers and practitioners on time-bound questions — language evaluation, security, law, public administration — who are not on the core staff."
	},
	{
		number: "04",
		title: "Secretariat",
		body: "Runs programmes, convenings, data handling, and the path from an enquiry to the right person."
	}
];
var teamGroups = [
	{
		title: "Research",
		icon: "flask",
		description: "A small standing team that designs tests and writes them up. It does not staff a help desk, and it does not implement a vendor's product.",
		focus: [
			"Model and agent evaluation",
			"Benchmark design for public-sector tasks",
			"Security testing of pilots",
			"Translation of results into procurement language"
		]
	},
	{
		title: "Fellows",
		icon: "users",
		description: "Early-career researchers and practitioners attached to a question for a fixed period. Fellows publish with the lab, under the same review.",
		focus: [
			"African language evaluation",
			"Data protection and public records",
			"Agent oversight and audit trails",
			"Critical-infrastructure case work"
		]
	},
	{
		title: "Secretariat",
		icon: "building",
		description: "The people who make the lab legible to a ministry: programmes, ethics routing, data handling, and a reply to the person who wrote in.",
		focus: [
			"Fellowship and course operations",
			"Ethics review routing",
			"Records and data handling",
			"Convenings with public institutions"
		]
	}
];
var programmes = [
	{
		title: "Fellowship in AI assurance",
		programme_type: "Fellowship",
		summary: "A year at Lower Kabete for early-career researchers who want to test systems, not only write about them.",
		description: "Fellows join a live question — language evaluation, agent oversight, data governance, or supply-chain assurance — and ship a note the lab will stand behind. The work is supervised, reviewed, and published in the lab's name when it meets the bar.",
		duration: "12 months",
		location: "Lower Kabete, Nairobi",
		audience: "Early-career African researchers",
		status: "Upcoming",
		display_order: 1
	},
	{
		title: "Executive course: assurance for people who sign",
		programme_type: "Executive course",
		summary: "Five days for directors, technical leads, and procurement officers who will have to approve or refuse a system.",
		description: "The course walks through a file the way a ministry actually meets it: the claim in the tender, the data the system would touch, the failure that matters, and the question to ask before signature. It is taught at the Kenya School of Government.",
		duration: "5 days",
		location: "Kenya School of Government",
		audience: "Directors, technical leads, procurement",
		status: "By invitation",
		display_order: 2
	},
	{
		title: "Convening on agentic systems in public workflows",
		programme_type: "Convening",
		summary: "Two days for ministries, regulators, and researchers on what to test before an agent is allowed to act.",
		description: "Sessions stay on cases: an agent that drafts, files, or queries a government system. We look at identity, logs, human stop rules, and the attacks that show up once a model can call a tool. No product pitches.",
		duration: "2 days",
		location: "Nairobi",
		audience: "Ministries, regulators, researchers",
		status: "Upcoming",
		display_order: 3
	}
];
var publications = [{
	title: "Internal responsibility matrix",
	output_type: "Framework",
	summary: "Who reviews ethics, who handles data, and who sees a finding before it is published. The document the lab uses to keep accountability assigned.",
	authors: "AIRLAB",
	topics: [
		"Governance",
		"Ethics review",
		"Data handling"
	],
	published_date: "2026-02-01",
	download_url: "https://www.airlab.africa/wp-content/uploads/2026/02/AIRLAB-IN-TERMS-OF-INTERNAL-RESPONSIBILITY-MATRIX.pdf",
	download_label: "Download the matrix"
}, {
	title: "What to test before an AI pilot in a public institution",
	output_type: "Working paper",
	summary: "A short list for the scoping conversation: the decision, the people affected, the data boundary, the stop rule, and the failure that would make the pilot a mistake.",
	authors: "AIRLAB Research",
	topics: [
		"Public sector",
		"Evaluation",
		"Pilots"
	],
	published_date: "2026-03-04",
	download_url: "/insights/agentic-systems-before-a-pilot",
	download_label: "Read the note"
}];
var insights = [
	{
		title: "Agentic systems in a public workflow: what to test before a pilot",
		slug: "agentic-systems-before-a-pilot",
		category: "Research note",
		excerpt: "Once a model can call a system of record, the failure mode is an action, not a bad paragraph. Here is what we ask to see before a pilot starts.",
		author: "AIRLAB Research",
		published_date: "2026-03-04",
		read_time: "7 min read",
		tags: [
			"Agentic systems",
			"Public sector",
			"Oversight"
		],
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

We will publish the cases that can be shared. Institutions we work with see their own results first.`
	},
	{
		title: "Building trust in artificial intelligence through explainability and transparency",
		slug: "explainability-and-transparency",
		category: "Policy brief",
		excerpt: "A model card is not an explanation a director can use. Trust, for a public institution, is a case file someone can check.",
		author: "AIRLAB Research",
		published_date: "2026-02-12",
		read_time: "6 min read",
		tags: [
			"Explainability",
			"Procurement",
			"Transparency"
		],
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

The lab's contribution is narrower than the word "trust" suggests. We test whether a claimed explanation survives contact with a real file, and we publish the method when we can.`
	},
	{
		title: "From data to decisions: advancing AI research through real-world applications",
		slug: "from-data-to-decisions",
		category: "Field note",
		excerpt: "A benchmark that never meets a queue, a form, or a statute will not tell a ministry whether to proceed. Notes from how we scope applied work.",
		author: "AIRLAB Research",
		published_date: "2026-01-20",
		read_time: "6 min read",
		tags: [
			"Evaluation",
			"Field work",
			"Public sector"
		],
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

The point of publishing is so the next ministry does not have to buy the same lesson at the same price.`
	},
	{
		title: "The role of responsible AI in shaping the future of intelligence",
		slug: "responsible-ai-public-decisions",
		category: "Analysis",
		excerpt: "Responsible AI is not a mood. In a public institution it is a set of duties: what may be automated, what must be logged, and who answers when it is wrong.",
		author: "AIRLAB Research",
		published_date: "2025-11-18",
		read_time: "8 min read",
		tags: [
			"Governance",
			"Responsibility",
			"Public sector"
		],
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

That is the standard we will use in reviews, courses, and the notes we publish.`
	}
];
var partnerSlides = [
	{
		id: "ksg",
		role: "Host institution",
		institution: "Kenya School of Government",
		title: "The lab sits inside the campus that trains the public service.",
		body: "AIRLAB is hosted at Lower Kabete, where Kenya School of Government trains officers from ministries and counties. Evaluation work is in the same institution as the people who procure systems and then have to live with them.",
		factLabel: "On this campus",
		fact: "The Regional Centre of Competence for Digital and AI Skills — with the Ministry of ICT, UNDP, Microsoft, and Google — trains public officers here. That programme belongs to the host institution. We do not claim it as a lab deliverable."
	},
	{
		id: "cyberpro",
		role: "Founding partner",
		institution: "Cyberpro Foundation",
		title: "A Nairobi cyber organisation that also builds rooms people train in.",
		body: "Cyberpro is the founding partner of the lab. The organisation is ISO 27001 certified, works across cybersecurity training and advisory, and treats AI governance as a research job rather than a slide in a course catalogue.",
		factLabel: "A room, not a banner",
		fact: "In 2026 Cyberpro opened a Cybersecurity and AI Lab at the University of Nairobi, Chiromo Campus: a hands-on space for threat exercises, data work, and AI-supported defence."
	},
	{
		id: "universities",
		role: "Training reach",
		institution: "University partners",
		title: "The partnership shows up as signed agreements.",
		body: "Capacity is a memorandum with a department, a lab a student can book, and a course that names the skill. It is not a row of logos.",
		factLabel: "On the record",
		fact: "Cyberpro has a memorandum with Mama Ngina University College covering cybersecurity courses, practice labs, and data protection, and has opened discussions with Masinde Muliro University of Science and Technology on a cybersecurity academy."
	},
	{
		id: "matrix",
		role: "How the partnership is governed",
		institution: "AIRLAB",
		title: "Accountability is a document.",
		body: "The lab wrote down who reviews ethics, who handles data, and who must see a finding before it is published. Institutions we work with are shown the results that concern them first.",
		factLabel: "Published",
		fact: "The internal responsibility matrix is public. It is the text we will be held to when a project is uncomfortable."
	}
];
function sortedProgrammes() {
	return [...programmes].sort((a, b) => a.display_order - b.display_order);
}
function latestInsights(count = 3) {
	return [...insights].sort((a, b) => b.published_date.localeCompare(a.published_date)).slice(0, count);
}
function getInsight(slug) {
	return insights.find((item) => item.slug === slug);
}
function formatDate(iso) {
	return (/* @__PURE__ */ new Date(iso + "T00:00:00")).toLocaleDateString("en-GB", {
		day: "numeric",
		month: "long",
		year: "numeric"
	});
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-h2e6rRXg.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var primaryNav = [
	{
		to: "/research",
		label: "Research"
	},
	{
		to: "/public-sector",
		label: "Public sector"
	},
	{
		to: "/programmes",
		label: "Programmes"
	},
	{
		to: "/insights",
		label: "Insights"
	},
	{
		to: "/about",
		label: "About"
	}
];
var mobileExtra = [{
	to: "/team",
	label: "Team and governance"
}, {
	to: "/contact",
	label: "Contact"
}];
function isActive(path, to) {
	return path === to || path.startsWith(`${to}/`);
}
function Header() {
	const path = useRouterState({ select: (s) => s.location.pathname });
	const [open, setOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setOpen(false);
	}, [path]);
	(0, import_react.useEffect)(() => {
		function onKey(event) {
			if (event.key === "Escape") setOpen(false);
		}
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "site-container flex h-16 items-center justify-between gap-6 md:h-19",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "flex items-baseline gap-2.5",
					"aria-label": "AIRLAB home",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-xl font-extrabold tracking-tight text-primary",
						children: "AIRLAB"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "eyebrow hidden text-muted-foreground sm:inline",
						children: "Nairobi"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					"aria-label": "Primary",
					className: "hidden items-center gap-6 lg:flex",
					children: primaryNav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: item.to,
						className: cn("text-sm font-medium text-foreground/75 hover:text-accent", isActive(path, item.to) && "text-accent"),
						children: item.label
					}, item.to))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ButtonLink, {
						to: "/contact",
						variant: "primary",
						className: "hidden md:inline-flex",
						children: "Work with us"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "inline-flex size-10 items-center justify-center rounded-lg border border-border text-primary lg:hidden",
						"aria-label": open ? "Close menu" : "Open menu",
						"aria-expanded": open,
						"aria-controls": "mobile-nav",
						onClick: () => setOpen((value) => !value),
						children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
							className: "size-5",
							"aria-hidden": true
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {
							className: "size-5",
							"aria-hidden": true
						})
					})]
				})
			]
		}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
			id: "mobile-nav",
			"aria-label": "Mobile",
			className: "absolute inset-x-0 top-full border-b border-border bg-background lg:hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "site-container flex flex-col",
				children: [[...primaryNav, ...mobileExtra].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: item.to,
					className: cn("flex min-h-11 items-center justify-between border-b border-border py-3 text-base font-medium text-foreground", isActive(path, item.to) && "text-accent"),
					children: [item.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
						className: "size-4 text-accent",
						"aria-hidden": true
					})]
				}, item.to)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "py-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ButtonLink, {
						to: "/contact",
						variant: "primary",
						className: "w-full justify-center",
						children: "Work with us"
					})
				})]
			})
		}) : null]
	});
}
var buttonVariants = {
	primary: "bg-primary text-primary-foreground hover:bg-primary/90",
	ghost: "border border-border bg-transparent text-primary hover:border-primary/40 hover:bg-muted",
	cyan: "bg-secondary text-secondary-foreground hover:bg-secondary/90",
	outlineNavy: "border border-primary-foreground/25 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
};
function ButtonLink({ to, variant = "primary", children, className, external }) {
	const classNames = cn("inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold", buttonVariants[variant], className);
	const icon = to.startsWith("#") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, {
		className: "size-4",
		"aria-hidden": true
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
		className: "size-4",
		"aria-hidden": true
	});
	if (external || to.startsWith("http") || to.startsWith("#")) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href: to,
		className: classNames,
		...external || to.startsWith("http") ? {
			target: "_blank",
			rel: "noreferrer"
		} : {},
		children: [children, icon]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to,
		className: classNames,
		children: [children, icon]
	});
}
function TextLink({ to, children, tone = "accent", external }) {
	const classNames = cn("inline-flex items-center gap-2 text-sm font-semibold hover:underline", tone === "cyan" ? "text-secondary" : "text-accent");
	const icon = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
		className: "size-4",
		"aria-hidden": true
	});
	if (external || to.startsWith("http")) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href: to,
		className: classNames,
		target: "_blank",
		rel: "noreferrer",
		children: [children, icon]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to,
		className: classNames,
		children: [children, icon]
	});
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "bg-primary text-primary-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "site-container section-pad grid-footer !pb-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-xl font-extrabold tracking-tight",
						children: "AIRLAB"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-xs text-sm leading-relaxed text-primary-foreground/65",
						children: "The AI research lab at the Kenya School of Government. We test systems before they reach citizens, publish what we find, and train the people who deploy them."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-5 text-sm leading-relaxed text-primary-foreground/65",
						children: [
							"Kenya School of Government",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Lower Kabete, Nairobi, Kenya"
						]
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					"aria-label": "Research",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow text-secondary",
						children: "Research"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-4 space-y-2.5 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/research",
								className: "text-primary-foreground/80 hover:text-primary-foreground",
								children: "Research themes"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/public-sector",
								className: "text-primary-foreground/80 hover:text-primary-foreground",
								children: "Public sector"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/insights",
								className: "text-primary-foreground/80 hover:text-primary-foreground",
								children: "Insights"
							}) })
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					"aria-label": "The lab",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow text-secondary",
						children: "The lab"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-4 space-y-2.5 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/about",
								className: "text-primary-foreground/80 hover:text-primary-foreground",
								children: "About"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/team",
								className: "text-primary-foreground/80 hover:text-primary-foreground",
								children: "Team and governance"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/programmes",
								className: "text-primary-foreground/80 hover:text-primary-foreground",
								children: "Programmes"
							}) })
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow text-secondary",
						children: "Work with us"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm leading-relaxed text-primary-foreground/65",
						children: "Ministries, regulators, universities, and companies with a problem that can be tested."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ButtonLink, {
							to: "/contact",
							variant: "cyan",
							children: "Start a conversation"
						})
					})
				] })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t border-primary-foreground/15",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "site-container flex flex-col gap-2 py-5 text-xs text-primary-foreground/55 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" AIRLAB. Hosted at the Kenya School of Government."
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A partnership with Cyberpro Foundation." })]
			})
		})]
	});
}
function PageHero({ eyebrow, title, lede }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "hero-pad border-b border-border bg-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "site-container",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow text-accent",
					children: eyebrow
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "type-page mt-4 max-w-3xl text-primary",
					children: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "lead mt-5 text-muted-foreground",
					children: lede
				})
			]
		})
	});
}
function SectionIntro({ eyebrow, title, note, dark = false, titleId }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid-intro",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [eyebrow ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: cn("eyebrow", dark ? "text-secondary" : "text-accent"),
			children: eyebrow
		}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			id: titleId,
			className: cn("type-section max-w-xl", eyebrow ? "mt-4" : "", dark ? "text-primary-foreground" : "text-primary"),
			children: title
		})] }), note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: cn("max-w-md text-sm leading-relaxed lg:justify-self-end lg:text-right", dark ? "text-primary-foreground/65" : "text-muted-foreground"),
			children: note
		}) : null]
	});
}
function CtaBand() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "section-pad bg-background",
		"aria-label": "Collaborate",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "site-container",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-lg bg-primary px-6 py-12 text-primary-foreground sm:px-12 sm:py-14",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow text-secondary",
						children: "Collaborate"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "type-cta mt-4 max-w-xl text-primary-foreground",
						children: "Bring us a problem worth researching."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-xl text-sm leading-relaxed text-primary-foreground/65 sm:text-base",
						children: "We work with ministries, regulators, universities, and companies when the question can be tested and the result can be written down."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-col gap-3 sm:flex-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ButtonLink, {
							to: "/contact",
							variant: "cyan",
							children: "Partner with AIRLAB"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ButtonLink, {
							to: "/research",
							variant: "outlineNavy",
							children: "Read our research"
						})]
					})
				]
			})
		})
	});
}
function StatusPill({ status }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("text-tag rounded-full px-2.5 py-1", status === "Applications open" ? "bg-secondary/15 text-accent" : status === "Upcoming" ? "bg-accent/10 text-accent" : "bg-muted text-muted-foreground"),
		children: status
	});
}
var styles_default = "/assets/styles-BVG4ZFW2.css";
var Route$9 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "AIRLAB | AI safety and security research, Nairobi" },
			{
				name: "theme-color",
				content: "#0A1A33"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,700;1,9..40,400&family=Manrope:wght@400;500;600;700;800&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: RootComponent,
	notFoundComponent: NotFound
});
function RootComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthProvider, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "#content",
					className: "sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-background focus:px-3 focus:py-2",
					children: "Skip to content"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					id: "content",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	});
}
function NotFound() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "hero-pad",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "site-container",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow text-accent",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "type-page mt-4 text-primary",
					children: "This page is not on the site."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "lead mt-5 text-muted-foreground",
					children: "The address may be mistyped, or the note has not been published."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "text-sm font-semibold text-accent hover:underline",
						children: "Back to the lab"
					})
				})
			]
		})
	});
}
var description$7 = "AI research lab at the Kenya School of Government, Nairobi. We test how AI behaves in public institutions, publish the evidence, and train the people who deploy it.";
var $$splitComponentImporter$8 = () => import("./routes-BgsUqfo6.mjs");
var Route$8 = createFileRoute("/")({
	head: () => ({
		meta: [
			{ title: "AIRLAB | AI safety and security research, Nairobi" },
			{
				name: "description",
				content: description$7
			},
			{
				name: "keywords",
				content: "AI research lab Kenya, AI safety Africa, AI security research Nairobi, responsible AI Kenya, AI governance Africa, public sector AI Kenya, Kenya School of Government AI, Cyberpro"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://www.airlab.africa/"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./about-I912Qc3B.mjs");
var description$6 = "AIRLAB is an independent AI research lab inside the Kenya School of Government, Lower Kabete, Nairobi, founded with Cyberpro Foundation.";
var Route$7 = createFileRoute("/about")({
	head: () => ({
		meta: [
			{ title: "About | AIRLAB" },
			{
				name: "description",
				content: description$6
			},
			{
				name: "keywords",
				content: "AIRLAB Nairobi, AI research lab Kenya, Kenya School of Government, Cyberpro Foundation, responsible AI Kenya, AI safety Africa"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://www.airlab.africa/about"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./contact-DaNbULuk.mjs");
var description$5 = "Start a conversation with AIRLAB at the Kenya School of Government, Lower Kabete, Nairobi. Research, public-sector work, fellowship, or press.";
var Route$6 = createFileRoute("/contact")({
	head: () => ({
		meta: [
			{ title: "Contact | AIRLAB" },
			{
				name: "description",
				content: description$5
			},
			{
				name: "keywords",
				content: "contact AIRLAB, AI research collaboration Kenya, public sector AI partnership, AI fellowship Kenya, Kenya School of Government Lower Kabete"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://www.airlab.africa/contact"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./programmes-DFErUBAq.mjs");
var description$4 = "Fellowships, executive courses, and convenings at AIRLAB, hosted at the Kenya School of Government in Nairobi, for public managers and researchers.";
var Route$5 = createFileRoute("/programmes")({
	head: () => ({
		meta: [
			{ title: "Programmes | AIRLAB" },
			{
				name: "description",
				content: description$4
			},
			{
				name: "keywords",
				content: "AI fellowship Kenya, AI governance course Kenya, executive course AI assurance, public sector AI training Nairobi, Kenya School of Government AI"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://www.airlab.africa/programmes"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./public-sector-CKrXa7FY.mjs");
var description$3 = "How AIRLAB works with Kenyan public institutions: readiness, controlled pilots, independent evaluation, and oversight — hosted at the Kenya School of Government.";
var Route$4 = createFileRoute("/public-sector")({
	head: () => ({
		meta: [
			{ title: "Public sector | AIRLAB" },
			{
				name: "description",
				content: description$3
			},
			{
				name: "keywords",
				content: "public sector AI Kenya, AI procurement Kenya, AI assurance Africa, AI governance Africa, Kenya School of Government AI, pre-procurement assurance, AI pilot evaluation"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://www.airlab.africa/public-sector"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./research-VxEaZEbA.mjs");
var description$2 = "Six research themes at AIRLAB, Nairobi: adversarial assurance, African languages, data governance, agents, critical infrastructure, and AI supply chains.";
var Route$3 = createFileRoute("/research")({
	head: () => ({
		meta: [
			{ title: "Research | AIRLAB" },
			{
				name: "description",
				content: description$2
			},
			{
				name: "keywords",
				content: "AI security research Nairobi, adversarial robustness, African language model evaluation, agentic AI security, AI supply chain, public sector AI Kenya, AI assurance Africa"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://www.airlab.africa/research"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./team-B9_54H5s.mjs");
var description$1 = "How AIRLAB is staffed and governed: research, fellows, and a secretariat, with a written responsibility matrix. Nairobi, Kenya School of Government.";
var Route$2 = createFileRoute("/team")({
	head: () => ({
		meta: [
			{ title: "Team and governance | AIRLAB" },
			{
				name: "description",
				content: description$1
			},
			{
				name: "keywords",
				content: "AIRLAB governance, AI research team Kenya, AI fellowship Kenya, responsibility matrix, Kenya School of Government, Cyberpro Foundation"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://www.airlab.africa/team"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./insights-OhyKtXKJ.mjs");
var description = "Policy briefs, field notes, and analysis from AIRLAB at the Kenya School of Government, Nairobi, written for people deciding about an AI system.";
var Route$1 = createFileRoute("/insights/")({
	head: () => ({
		meta: [
			{ title: "Insights | AIRLAB" },
			{
				name: "description",
				content: description
			},
			{
				name: "keywords",
				content: "AI policy research Kenya, AI safety Africa, explainability, agentic AI, responsible AI Kenya, public sector AI research"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://www.airlab.africa/insights"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitNotFoundComponentImporter = () => import("../_slug-B3sV9bF1.mjs");
var $$splitComponentImporter = () => import("../_slug-Ca9vLVsE.mjs");
var Route = createFileRoute("/insights/$slug")({
	loader: ({ params }) => {
		const insight = getInsight(params.slug);
		if (!insight) throw notFound();
		return { insight };
	},
	head: ({ loaderData }) => {
		if (!loaderData) return { meta: [{ title: "Not found | AIRLAB" }] };
		const { insight } = loaderData;
		return {
			meta: [
				{ title: `${insight.title} | AIRLAB` },
				{
					name: "description",
					content: insight.excerpt
				},
				{
					name: "keywords",
					content: insight.tags.join(", ")
				}
			],
			links: [{
				rel: "canonical",
				href: `https://www.airlab.africa/insights/${insight.slug}`
			}]
		};
	},
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent")
});
var IndexRoute = Route$8.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$9
});
var AboutRoute = Route$7.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => Route$9
});
var ContactRoute = Route$6.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$9
});
var ProgrammesRoute = Route$5.update({
	id: "/programmes",
	path: "/programmes",
	getParentRoute: () => Route$9
});
var PublicSectorRoute = Route$4.update({
	id: "/public-sector",
	path: "/public-sector",
	getParentRoute: () => Route$9
});
var ResearchRoute = Route$3.update({
	id: "/research",
	path: "/research",
	getParentRoute: () => Route$9
});
var TeamRoute = Route$2.update({
	id: "/team",
	path: "/team",
	getParentRoute: () => Route$9
});
var InsightsIndexRoute = Route$1.update({
	id: "/insights/",
	path: "/insights/",
	getParentRoute: () => Route$9
});
var rootRouteChildren = {
	IndexRoute,
	AboutRoute,
	ContactRoute,
	ProgrammesRoute,
	PublicSectorRoute,
	ResearchRoute,
	TeamRoute,
	InsightsSlugRoute: Route.update({
		id: "/insights/$slug",
		path: "/insights/$slug",
		getParentRoute: () => Route$9
	}),
	InsightsIndexRoute
};
var routeTree = Route$9._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { themes as S, principles as _, CtaBand as a, structure as b, StatusPill as c, formatDate as d, interests as f, partnerSlides as g, offers as h, ButtonLink as i, TextLink as l, methods as m, Route as n, PageHero as o, latestInsights as p, description$7 as r, SectionIntro as s, router_exports as t, engagement as u, publications as v, teamGroups as x, sortedProgrammes as y };
