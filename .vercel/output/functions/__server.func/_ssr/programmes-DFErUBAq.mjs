import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as Users, u as MapPin, x as Calendar } from "../_libs/lucide-react.mjs";
import { a as CtaBand, c as StatusPill, l as TextLink, o as PageHero, y as sortedProgrammes } from "./router-h2e6rRXg.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/programmes-DFErUBAq.js
var import_jsx_runtime = require_jsx_runtime();
function ProgrammesPage() {
	const programmes = sortedProgrammes();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			eyebrow: "Programmes",
			title: "Building the people who will hold AI accountable.",
			lede: "A fellowship, an executive course, and convenings. All of them assume the participant will have to defend a decision about a real system."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-pad bg-background",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "site-container grid gap-5 md:grid-cols-2",
				children: programmes.map((programme) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "flex flex-col rounded-lg border border-border p-6 sm:p-7",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow text-accent",
								children: programme.programme_type
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: programme.status })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-5 font-display text-xl font-bold tracking-tight text-primary",
							children: programme.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm font-medium leading-relaxed text-foreground",
							children: programme.summary
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-relaxed text-muted-foreground",
							children: programme.description
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-6 space-y-2 border-t border-border pt-4 text-sm text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
										className: "size-4 text-accent",
										"aria-hidden": true
									}), programme.duration]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
										className: "size-4 text-accent",
										"aria-hidden": true
									}), programme.location]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
										className: "size-4 text-accent",
										"aria-hidden": true
									}), programme.audience]
								})
							]
						})
					]
				}, programme.title))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-pad bg-muted",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "site-container grid-split",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "type-section text-primary",
					children: "Public managers, researchers, and the people in between."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-xl space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Executive courses are for directors, technical leads, and procurement officers who will sign, refuse, or supervise a system. The material is a file, not a tour of the industry." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The fellowship is for early-career African researchers who want time on a question the lab is already testing, with publication under review rather than a certificate for attendance." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextLink, {
							to: "/contact",
							children: "Ask about a programme"
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CtaBand, {})
	] });
}
//#endregion
export { ProgrammesPage as component };
