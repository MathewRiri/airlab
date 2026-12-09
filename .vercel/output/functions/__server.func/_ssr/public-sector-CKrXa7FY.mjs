import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as CtaBand, h as offers, l as TextLink, o as PageHero, u as engagement } from "./router-h2e6rRXg.mjs";
import { t as SiteIcon } from "./icons-Cy-KFTYV.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/public-sector-CKrXa7FY.js
var import_jsx_runtime = require_jsx_runtime();
function PublicSectorPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			eyebrow: "Public sector",
			title: "Adoption with evidence attached.",
			lede: "Institutions need to know what a system does on their task, with their data rules, before it meets a citizen. We write that down."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-pad bg-background",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "site-container",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "type-section-sm max-w-xl text-primary",
						children: "Four stages, each useful on its own."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base",
						children: "You do not have to buy a programme. A scoping note, a pilot protocol, an evaluation, or an oversight design can stand alone."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-12 grid gap-5 md:grid-cols-2",
						children: engagement.map((stage) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "rounded-lg border border-border p-6 sm:p-7",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-xs font-bold tracking-widest text-accent",
										children: stage.number
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteIcon, {
										name: stage.icon,
										className: "size-5 text-accent"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-6 font-display text-lg font-bold tracking-tight text-primary",
									children: stage.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm leading-relaxed text-muted-foreground",
									children: stage.body
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-4 text-sm leading-relaxed text-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold",
										children: "Output. "
									}), stage.output]
								})
							]
						}, stage.number))
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-pad bg-primary text-primary-foreground",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "site-container grid-split",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow text-secondary",
						children: "What you leave with"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "type-section mt-4 text-primary-foreground",
						children: "Independent work, documented clearly enough to act on."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-md text-sm leading-relaxed text-primary-foreground/65 sm:text-base",
						children: "The point is a file a procurement officer, a data-protection lead, or a regulator can read without us in the room."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-primary-foreground/15 border-y border-primary-foreground/15",
					children: offers.map((offer) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-base font-bold text-primary-foreground",
							children: offer.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed text-primary-foreground/65",
							children: offer.body
						})]
					}, offer.title))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-pad bg-muted",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "site-container",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-3xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "type-section-sm text-primary",
							children: "Start with a scoping conversation."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base",
							children: "Tell us the system, who it serves, and the decision you are trying to make. The first conversation is short and there is no fee for it. If we are the wrong lab, we will say so."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-6",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextLink, {
								to: "/contact",
								children: "Request a scoping conversation"
							})
						})
					]
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CtaBand, {})
	] });
}
//#endregion
export { PublicSectorPage as component };
