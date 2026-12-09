import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as CtaBand, l as TextLink, o as PageHero, x as teamGroups } from "./router-h2e6rRXg.mjs";
import { t as SiteIcon } from "./icons-Cy-KFTYV.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/team-B9_54H5s.js
var import_jsx_runtime = require_jsx_runtime();
function TeamPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			eyebrow: "Team and governance",
			title: "A small lab with a wide network.",
			lede: "Names change. The structure does not: a research team, fellows on fixed questions, and a secretariat that keeps ethics, data, and replies in order."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-pad bg-background",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "site-container grid gap-5 lg:grid-cols-3",
				children: teamGroups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "flex flex-col rounded-lg border border-border p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteIcon, {
							name: group.icon,
							className: "size-5 text-accent"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-5 font-display text-lg font-bold tracking-tight text-primary",
							children: group.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-relaxed text-muted-foreground",
							children: group.description
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-6 space-y-2 border-t border-border pt-4",
							children: group.focus.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex gap-3 text-sm text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-2 size-1 shrink-0 rounded-full bg-secondary",
									"aria-hidden": true
								}), item]
							}, item))
						})
					]
				}, group.title))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-pad bg-muted",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "site-container grid-split",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "type-section text-primary",
					children: "Responsibility is written down."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-xl space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The internal responsibility matrix assigns ethics review, data handling, and pre-publication sharing. A finding that concerns an institution is shown to that institution before it is public." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We do not publish individual staff as a substitute for that document. If you want to work on a question, the fellowship is the door." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextLink, {
							to: "/programmes",
							children: "Join the fellowship"
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CtaBand, {})
	] });
}
//#endregion
export { TeamPage as component };
