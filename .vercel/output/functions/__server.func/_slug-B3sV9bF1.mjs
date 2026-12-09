import { S as require_jsx_runtime, b as Link } from "./_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-B3sV9bF1.js
var import_jsx_runtime = require_jsx_runtime();
function MissingInsight() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "hero-pad",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "site-container",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-3xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow text-accent",
						children: "Insights"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "type-page mt-4 text-primary",
						children: "We have not published that note."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "lead mt-5 text-muted-foreground",
						children: "The link may be old, or the slug does not match a piece that has cleared review."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/insights",
						className: "mt-6 inline-flex text-sm font-semibold text-accent hover:underline",
						children: "← All insights"
					})
				]
			})
		})
	});
}
//#endregion
export { MissingInsight as notFoundComponent };
