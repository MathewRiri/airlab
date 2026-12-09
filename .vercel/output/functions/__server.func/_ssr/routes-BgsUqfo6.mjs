import { i as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, Y as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { b as ChevronLeft, c as Pause, r as Users, s as Play, u as MapPin, x as Calendar, y as ChevronRight } from "../_libs/lucide-react.mjs";
import { S as themes, a as CtaBand, d as formatDate, g as partnerSlides, i as ButtonLink, l as TextLink, p as latestInsights, r as description$7, s as SectionIntro, y as sortedProgrammes } from "./router-h2e6rRXg.mjs";
import { t as SiteIcon } from "./icons-Cy-KFTYV.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BgsUqfo6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PartnerSlider() {
	const [index, setIndex] = (0, import_react.useState)(0);
	const [paused, setPaused] = (0, import_react.useState)(false);
	const [reduceMotion, setReduceMotion] = (0, import_react.useState)(false);
	const count = partnerSlides.length;
	const slide = partnerSlides[index];
	(0, import_react.useEffect)(() => {
		const media = window.matchMedia("(prefers-reduced-motion: reduce)");
		const apply = () => setReduceMotion(media.matches);
		apply();
		media.addEventListener("change", apply);
		return () => media.removeEventListener("change", apply);
	}, []);
	(0, import_react.useEffect)(() => {
		if (paused || reduceMotion) return;
		const timer = window.setInterval(() => {
			setIndex((current) => (current + 1) % count);
		}, 8e3);
		return () => window.clearInterval(timer);
	}, [
		paused,
		reduceMotion,
		count
	]);
	function go(next) {
		setIndex((next + count) % count);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "partners",
		className: "section-pad bg-primary text-primary-foreground",
		"aria-roledescription": "carousel",
		"aria-label": "Partner achievements",
		onMouseEnter: () => setPaused(true),
		onMouseLeave: () => setPaused(false),
		onFocus: () => setPaused(true),
		onBlur: () => setPaused(false),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "site-container",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-end justify-between gap-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow text-secondary",
							children: "Partners"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "type-section mt-4 text-primary-foreground",
							children: "What the partnership has already built."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "max-w-sm text-sm leading-relaxed text-primary-foreground/65",
						children: "Host institution, founding partner, and the agreements around them. Each slide is a fact we can point to."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12 overflow-hidden rounded-lg border border-primary-foreground/15",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex transition-transform duration-500 ease-out motion-reduce:transition-none",
						style: { transform: `translateX(-${index * 100}%)` },
						children: partnerSlides.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "w-full shrink-0 bg-primary px-6 py-8 sm:px-10 sm:py-12",
							"aria-hidden": item.id !== slide.id,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "eyebrow text-secondary",
									children: item.role
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 font-display text-sm font-semibold tracking-wide text-primary-foreground/80",
									children: item.institution
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-3 max-w-3xl font-display text-2xl font-bold tracking-tight text-primary-foreground sm:text-3xl",
									children: item.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-5 max-w-2xl text-sm leading-relaxed text-primary-foreground/70 sm:text-base",
									children: item.body
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-8 border-t border-primary-foreground/15 pt-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "eyebrow text-secondary",
										children: item.factLabel
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 max-w-2xl text-sm leading-relaxed text-primary-foreground/80",
										children: item.fact
									})]
								})
							]
						}, item.id))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 h-px bg-primary-foreground/15",
					"aria-hidden": true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-px bg-secondary transition-all duration-500 motion-reduce:transition-none",
						style: { width: `${(index + 1) / count * 100}%` }
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 flex flex-wrap items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-2",
						role: "tablist",
						"aria-label": "Choose an achievement",
						children: partnerSlides.map((item, itemIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							role: "tab",
							"aria-selected": itemIndex === index,
							"aria-label": `${item.institution}, achievement ${itemIndex + 1} of ${count}`,
							className: `h-2.5 rounded-full transition-all ${itemIndex === index ? "w-8 bg-secondary" : "w-2.5 bg-primary-foreground/30"}`,
							onClick: () => go(itemIndex)
						}, item.id))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "inline-flex size-11 items-center justify-center rounded-lg border border-primary-foreground/25 text-primary-foreground hover:bg-primary-foreground/10",
								"aria-label": paused ? "Play achievements" : "Pause achievements",
								onClick: () => setPaused((value) => !value),
								children: paused ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
									className: "size-4",
									"aria-hidden": true
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, {
									className: "size-4",
									"aria-hidden": true
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "inline-flex size-11 items-center justify-center rounded-lg border border-primary-foreground/25 text-primary-foreground hover:bg-primary-foreground/10",
								"aria-label": "Previous achievement",
								onClick: () => go(index - 1),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {
									className: "size-4",
									"aria-hidden": true
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "inline-flex size-11 items-center justify-center rounded-lg border border-primary-foreground/25 text-primary-foreground hover:bg-primary-foreground/10",
								"aria-label": "Next achievement",
								onClick: () => go(index + 1),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
									className: "size-4",
									"aria-hidden": true
								})
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextLink, {
						to: "https://www.airlab.africa/wp-content/uploads/2026/02/AIRLAB-IN-TERMS-OF-INTERNAL-RESPONSIBILITY-MATRIX.pdf",
						tone: "cyan",
						external: true,
						children: "Read the responsibility matrix"
					})
				})
			]
		})
	});
}
var organization = {
	"@context": "https://schema.org",
	"@type": "ResearchOrganization",
	name: "AIRLAB",
	url: "https://www.airlab.africa/",
	description: description$7,
	address: {
		"@type": "PostalAddress",
		streetAddress: "Kenya School of Government, Lower Kabete",
		addressLocality: "Nairobi",
		addressCountry: "KE"
	},
	parentOrganization: [{
		"@type": "Organization",
		name: "Kenya School of Government"
	}, {
		"@type": "Organization",
		name: "Cyberpro Foundation"
	}],
	knowsAbout: [
		"AI safety",
		"AI security",
		"AI governance",
		"public sector AI",
		"responsible AI"
	]
};
function Home() {
	const programmes = sortedProgrammes();
	const insights = latestInsights(3);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			dangerouslySetInnerHTML: { __html: JSON.stringify(organization) }
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "hero-pad border-b border-primary-foreground/15 bg-primary text-primary-foreground",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "site-container grid-hero",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "eyebrow flex items-center gap-2 text-secondary",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-block size-1.5 rounded-full bg-secondary",
							"aria-hidden": true
						}), "Nairobi, Kenya · Kenya School of Government"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "type-hero mt-5 max-w-xl text-primary-foreground",
						children: "Research that makes AI safe enough to trust in public hands."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "lead mt-5 text-primary-foreground/70",
						children: "AIRLAB is the AI research lab hosted at the Kenya School of Government, in partnership with Cyberpro Foundation. We test how AI systems behave inside African public institutions, publish what we find, and train the people who deploy them."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-col gap-3 sm:flex-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ButtonLink, {
							to: "#research",
							variant: "cyan",
							children: "Our research areas"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ButtonLink, {
							to: "#programmes",
							variant: "outlineNavy",
							children: "Programmes"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-10 grid grid-cols-3 gap-4 border-t border-primary-foreground/15 pt-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "font-display text-2xl font-extrabold tracking-tight text-primary-foreground",
								children: "6"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 text-xs uppercase tracking-widest text-primary-foreground/60",
								children: "Active themes"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "font-display text-2xl font-extrabold tracking-tight text-primary-foreground",
								children: "4"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 text-xs uppercase tracking-widest text-primary-foreground/60",
								children: "Ways we test"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "font-display text-2xl font-extrabold tracking-tight text-primary-foreground",
								children: "1"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 text-xs uppercase tracking-widest text-primary-foreground/60",
								children: "National host"
							})] })
						]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "rounded-lg border border-primary-foreground/20 p-6 sm:p-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow text-secondary",
							children: "On the bench"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
							className: "mt-5 divide-y divide-primary-foreground/15",
							children: themes.map((theme) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `#${theme.id}`,
								className: "flex items-baseline gap-4 py-3 text-sm text-primary-foreground/85 hover:text-secondary",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-xs font-bold tracking-widest text-secondary",
									children: theme.number
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: theme.title })]
							}) }, theme.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 border-t border-primary-foreground/15 pt-4 text-sm text-primary-foreground/65",
							children: "Hosted at the Kenya School of Government, Lower Kabete, Nairobi."
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			id: "lab",
			className: "section-pad bg-background",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "site-container grid-split",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "order-2 lg:order-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-lg border border-border p-6 sm:p-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow text-accent",
								children: "Lower Kabete"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 font-display text-2xl font-bold tracking-tight text-primary",
								children: "A lab inside Kenya’s public-service institution."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "mt-6 space-y-4 border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-2 size-1 shrink-0 rounded-full bg-secondary",
											"aria-hidden": true
										}), "Applied AI security and safety research, written so a ministry can use it."]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-2 size-1 shrink-0 rounded-full bg-secondary",
											"aria-hidden": true
										}), "Support for public institutions that need evidence before deployment."]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-2 size-1 shrink-0 rounded-full bg-secondary",
											"aria-hidden": true
										}), "Fellowships, executive courses, and convenings for the people who will be accountable."]
									})
								]
							})
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "order-1 lg:order-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow text-accent",
							children: "The lab"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "type-section mt-4 text-primary",
							children: "A trusted place for Africa to test AI before it reaches citizens."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 max-w-xl space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Adoption across governments is moving faster than the capacity to check what a system does. AIRLAB exists to close that gap with tests, not with a slogan." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We are hosted at the Kenya School of Government and founded with Cyberpro Foundation. The work is applied: adversarial testing, language evaluation, data governance, agents, critical infrastructure, and the supply chain behind a procured model." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-6",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextLink, {
								to: "/about",
								children: "How AIRLAB is structured"
							})
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			id: "research",
			className: "section-pad bg-muted",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "site-container",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionIntro, {
						eyebrow: "01 / Research",
						title: "Six themes we are actively researching.",
						note: "Each theme pairs a technical test with the governance question an institution actually has to answer."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
						children: themes.map((theme) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							id: theme.id,
							className: "rounded-lg border border-border bg-background p-6 transition-colors hover:border-accent/40",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteIcon, {
									name: theme.icon,
									className: "size-5 text-accent"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-5 font-display text-base font-bold tracking-tight text-primary",
									children: theme.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm leading-relaxed text-muted-foreground",
									children: theme.summary
								})
							]
						}, theme.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextLink, {
							to: "/research",
							children: "Explore the research programme"
						})
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			id: "programmes",
			className: "section-pad bg-background",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "site-container",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionIntro, {
						eyebrow: "02 / Programmes",
						title: "Building the people who will hold AI accountable.",
						note: "Courses and a fellowship for public managers and early-career researchers. Convenings stay on cases, not product launches."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-12 grid gap-5 md:grid-cols-3",
						children: programmes.map((programme) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "flex flex-col rounded-lg border border-border bg-background p-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "eyebrow text-accent",
									children: programme.programme_type
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-4 font-display text-lg font-bold tracking-tight text-primary",
									children: programme.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm leading-relaxed text-muted-foreground",
									children: programme.summary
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
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextLink, {
							to: "/programmes",
							children: "See all programmes"
						})
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartnerSlider, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-pad bg-muted",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "site-container",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionIntro, {
						eyebrow: "03 / Insights",
						title: "Evidence, published openly.",
						note: "Policy briefs, field notes, and analysis written for people who have to decide about a system."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-12 overflow-hidden rounded-lg bg-border",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-px md:grid-cols-3",
							children: insights.map((insight) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "flex flex-col bg-background p-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "flex flex-wrap items-center gap-x-3 gap-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "eyebrow text-accent",
											children: insight.category
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs text-muted-foreground",
											children: formatDate(insight.published_date)
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-4 font-display text-base font-bold leading-snug tracking-tight text-primary",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/insights/$slug",
											params: { slug: insight.slug },
											className: "hover:text-accent",
											children: insight.title
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-sm leading-relaxed text-muted-foreground",
										children: insight.excerpt
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-auto pt-6",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextLink, {
											to: `/insights/${insight.slug}`,
											children: "Read"
										})
									})
								]
							}, insight.slug))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextLink, {
							to: "/insights",
							children: "All insights"
						})
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CtaBand, {})
	] });
}
//#endregion
export { Home as component };
