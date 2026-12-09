import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as principles, a as CtaBand, b as structure, l as TextLink, o as PageHero } from "./router-h2e6rRXg.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-I912Qc3B.js
var import_jsx_runtime = require_jsx_runtime();
function AboutPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			eyebrow: "About",
			title: "An independent research lab inside Kenya’s public service.",
			lede: "AIRLAB is a partnership between Cyberpro Foundation and the Kenya School of Government. The lab works from the Lower Kabete campus in Nairobi."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-pad bg-background",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "site-container grid-split-about",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "type-section text-primary",
					children: "The gap between adoption and evidence."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-xl space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Ministries, counties, and regulators are already being offered systems that draft, classify, monitor, and — increasingly — act. The offer arrives faster than the ability to test it." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A lab hosted by the institution that trains the public service can do something a private demo cannot: put researchers next to the officers who will carry the risk, and publish the method." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The work is deliberately applied. We would rather answer a narrow question about a real workflow than issue a general view of “AI in Africa”." })
					]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-pad bg-muted",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "site-container",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "type-section-sm max-w-xl text-primary",
					children: "Four principles that shape every engagement."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12 overflow-hidden rounded-lg bg-border",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-px sm:grid-cols-2",
						children: principles.map((principle) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "bg-background p-6 sm:p-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-lg font-bold tracking-tight text-primary",
								children: principle.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm leading-relaxed text-muted-foreground",
								children: principle.body
							})]
						}, principle.title))
					})
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-pad bg-background",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "site-container",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "type-section-sm text-primary",
						children: "Who does what."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-10 divide-y divide-border border-y border-border",
						children: structure.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid-structure-row py-7",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-sm font-bold tracking-widest text-accent",
									children: row.number
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-lg font-bold tracking-tight text-primary",
									children: row.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm leading-relaxed text-muted-foreground",
									children: row.body
								})
							]
						}, row.number))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextLink, {
							to: "/team",
							children: "Team and governance"
						})
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CtaBand, {})
	] });
}
//#endregion
export { AboutPage as component };
