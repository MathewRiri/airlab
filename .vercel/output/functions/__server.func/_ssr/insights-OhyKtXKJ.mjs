import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as CtaBand, d as formatDate, l as TextLink, o as PageHero, p as latestInsights } from "./router-h2e6rRXg.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/insights-OhyKtXKJ.js
var import_jsx_runtime = require_jsx_runtime();
function InsightsPage() {
	const items = latestInsights(20);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			eyebrow: "Insights",
			title: "Evidence, published openly.",
			lede: "Policy briefs, field notes, and analysis from the lab, written for people who have to make a decision about an AI system."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-pad bg-background",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "site-container",
				children: items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-lg border border-border p-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-lg font-bold text-primary",
						children: "Nothing is published yet."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: "Notes appear here when they have been through review."
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-hidden rounded-lg bg-border",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-px md:grid-cols-2",
						children: items.map((insight) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "flex flex-col bg-background p-6 sm:p-8",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex flex-wrap items-center gap-x-3 gap-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "eyebrow text-accent",
										children: insight.category
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs text-muted-foreground",
										children: [
											formatDate(insight.published_date),
											" · ",
											insight.read_time
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-4 font-display text-lg font-bold leading-snug tracking-tight text-primary",
									children: insight.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm leading-relaxed text-muted-foreground",
									children: insight.excerpt
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-auto pt-6",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextLink, {
										to: `/insights/${insight.slug}`,
										children: ["Read the ", insight.category.toLowerCase()]
									})
								})
							]
						}, insight.slug))
					})
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CtaBand, {})
	] });
}
//#endregion
export { InsightsPage as component };
