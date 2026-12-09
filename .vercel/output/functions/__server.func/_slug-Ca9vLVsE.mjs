import { S as require_jsx_runtime, b as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { a as CtaBand, d as formatDate, n as Route } from "./_ssr/router-h2e6rRXg.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-Ca9vLVsE.js
var import_jsx_runtime = require_jsx_runtime();
function inlineNodes(text, keyPrefix) {
	const pattern = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
	const nodes = [];
	let last = 0;
	let match;
	let index = 0;
	while (match = pattern.exec(text)) {
		if (match.index > last) nodes.push(text.slice(last, match.index));
		const token = match[0];
		if (token.startsWith("**")) nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: token.slice(2, -2) }, `${keyPrefix}-b-${index}`));
		else {
			const linked = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
			if (linked) {
				const href = linked[2];
				const safe = href.startsWith("/") || href.startsWith("https://") || href.startsWith("http://");
				nodes.push(safe ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href,
					children: linked[1]
				}, `${keyPrefix}-a-${index}`) : linked[1]);
			}
		}
		last = match.index + token.length;
		index += 1;
	}
	if (last < text.length) nodes.push(text.slice(last));
	return nodes;
}
function Markdown({ source }) {
	const blocks = source.trim().split(/\n\n+/);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "article-body",
		children: blocks.map((block, index) => {
			const key = `b-${index}`;
			if (block.startsWith("### ")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: inlineNodes(block.slice(4), key) }, key);
			if (block.startsWith("## ")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: inlineNodes(block.slice(3), key) }, key);
			if (block.startsWith("> ")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", { children: inlineNodes(block.replace(/^> /gm, ""), key) }, key);
			const lines = block.split("\n");
			if (lines.every((line) => line.startsWith("- "))) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: lines.map((line, lineIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: inlineNodes(line.slice(2), `${key}-${lineIndex}`) }, `${key}-${lineIndex}`)) }, key);
			if (lines.every((line) => /^\d+\. /.test(line))) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", { children: lines.map((line, lineIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: inlineNodes(line.replace(/^\d+\. /, ""), `${key}-${lineIndex}`) }, `${key}-${lineIndex}`)) }, key);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: inlineNodes(block.replace(/\n/g, " "), key) }, key);
		})
	});
}
function InsightArticle() {
	const { insight } = Route.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
		className: "hero-pad bg-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "site-container",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-3xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/insights",
						className: "text-xs font-semibold uppercase tracking-widest text-accent hover:underline",
						children: "← All insights"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-8 flex flex-wrap items-center gap-x-3 gap-y-1",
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "type-article mt-4 text-primary",
						children: insight.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg",
						children: insight.excerpt
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-col gap-4 border-y border-border py-4 sm:flex-row sm:items-center sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-medium text-primary",
							children: insight.author
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "flex flex-wrap gap-2",
							children: insight.tags.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "text-tag rounded-full bg-muted px-2.5 py-1 text-muted-foreground",
								children: tag
							}, tag))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Markdown, { source: insight.body }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
						className: "mt-12 rounded-lg bg-muted p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-lg font-bold tracking-tight text-primary",
								children: "Working on a related question?"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-relaxed text-muted-foreground",
								children: "Tell us the system, who it serves, and the decision in front of you."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/contact",
								className: "mt-4 inline-flex text-sm font-semibold text-accent hover:underline",
								children: "Start a conversation"
							})
						]
					})
				]
			})
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CtaBand, {})] });
}
//#endregion
export { InsightArticle as component };
