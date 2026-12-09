import { i as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, Y as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as Clock, d as LoaderCircle, u as MapPin } from "../_libs/lucide-react.mjs";
import { i as string, r as object } from "../_libs/zod.mjs";
import { f as interests } from "./router-h2e6rRXg.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-DaNbULuk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var schema = object({
	name: string().trim().min(2, "Enter your name."),
	email: string().trim().email("Enter a valid email address."),
	organisation: string().trim().optional(),
	role: string().trim().optional(),
	interest: string().min(1, "Choose an area of interest."),
	message: string().trim().min(20, "Write at least a sentence about the problem.")
});
var empty = {
	name: "",
	email: "",
	organisation: "",
	role: "",
	interest: "",
	message: ""
};
function EnquiryForm() {
	const [values, setValues] = (0, import_react.useState)(empty);
	const [errors, setErrors] = (0, import_react.useState)({});
	const [sending, setSending] = (0, import_react.useState)(false);
	const [sent, setSent] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!sent) return;
		document.getElementById("enquiry-received")?.scrollIntoView({ block: "start" });
	}, [sent]);
	function update(key, value) {
		setValues((current) => ({
			...current,
			[key]: value
		}));
	}
	async function onSubmit(event) {
		event.preventDefault();
		const parsed = schema.safeParse(values);
		if (!parsed.success) {
			const next = {};
			for (const issue of parsed.error.issues) {
				const key = issue.path[0];
				if (!next[key]) next[key] = issue.message;
			}
			setErrors(next);
			return;
		}
		setErrors({});
		setSending(true);
		await new Promise((resolve) => setTimeout(resolve, 500));
		const record = {
			...parsed.data,
			status: "new",
			submitted_at: (/* @__PURE__ */ new Date()).toISOString()
		};
		try {
			const existing = JSON.parse(window.localStorage.getItem("airlab-enquiries") ?? "[]");
			existing.push(record);
			window.localStorage.setItem("airlab-enquiries", JSON.stringify(existing));
		} catch {}
		setSending(false);
		setSent(true);
	}
	if (sent) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		id: "enquiry-received",
		className: "scroll-mt-24 rounded-lg border border-border bg-background p-6 sm:p-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow text-accent",
				children: "Received"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-4 font-display text-xl font-bold tracking-tight text-primary",
				children: "Thank you — your enquiry is with us."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm leading-relaxed text-muted-foreground",
				children: "We read every message and route it to the right person in the research or programme team. We aim to reply within three working days."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "mt-6 text-sm font-semibold text-accent hover:underline",
				onClick: () => {
					setSent(false);
					setValues(empty);
				},
				children: "Send another enquiry"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit,
		noValidate: true,
		className: "rounded-lg border border-border bg-background p-6 sm:p-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-5 sm:grid-cols-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Name",
					error: errors.name,
					htmlFor: "name",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "name",
						name: "name",
						autoComplete: "name",
						className: "field",
						value: values.name,
						onChange: (event) => update("name", event.target.value),
						"aria-invalid": Boolean(errors.name),
						"aria-describedby": errors.name ? "name-error" : void 0
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Email",
					error: errors.email,
					htmlFor: "email",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "email",
						name: "email",
						type: "email",
						autoComplete: "email",
						className: "field",
						value: values.email,
						onChange: (event) => update("email", event.target.value),
						"aria-invalid": Boolean(errors.email),
						"aria-describedby": errors.email ? "email-error" : void 0
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Organisation",
					error: errors.organisation,
					htmlFor: "organisation",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "organisation",
						name: "organisation",
						autoComplete: "organization",
						className: "field",
						value: values.organisation,
						onChange: (event) => update("organisation", event.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Role",
					error: errors.role,
					htmlFor: "role",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "role",
						name: "role",
						autoComplete: "organization-title",
						className: "field",
						value: values.role,
						onChange: (event) => update("role", event.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Area of interest",
					error: errors.interest,
					htmlFor: "interest",
					className: "sm:col-span-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						id: "interest",
						name: "interest",
						className: "field",
						value: values.interest,
						onChange: (event) => update("interest", event.target.value),
						"aria-invalid": Boolean(errors.interest),
						"aria-describedby": errors.interest ? "interest-error" : void 0,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Select an area"
						}), interests.map((interest) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: interest,
							children: interest
						}, interest))]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Message",
					error: errors.message,
					htmlFor: "message",
					className: "sm:col-span-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						id: "message",
						name: "message",
						rows: 5,
						className: "field resize-y",
						value: values.message,
						onChange: (event) => update("message", event.target.value),
						"aria-invalid": Boolean(errors.message),
						"aria-describedby": errors.message ? "message-error" : void 0
					})
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "submit",
			disabled: sending,
			className: "mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60 sm:w-auto",
			children: [sending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
				className: "size-4 motion-safe:animate-spin",
				"aria-hidden": true
			}) : null, sending ? "Sending" : "Send enquiry"]
		})]
	});
}
function Field({ label, htmlFor, error, children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				htmlFor,
				className: "form-label text-primary",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2",
				children
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				id: `${htmlFor}-error`,
				className: "mt-1.5 text-xs text-destructive",
				children: error
			}) : null
		]
	});
}
function ContactPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "hero-pad bg-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "site-container grid-split-about items-start",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow text-accent",
					children: "Contact"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "type-page mt-4 text-primary",
					children: "Start a conversation with the lab."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "lead mt-5 text-muted-foreground",
					children: "Tell us what you are working on. We read every message and route it to the right person in the research or programme team."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 space-y-5 border-t border-border pt-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
							className: "mt-0.5 size-4 shrink-0 text-accent",
							"aria-hidden": true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm leading-relaxed text-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold",
									children: "AIRLAB"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"Kenya School of Government, Lower Kabete, Nairobi, Kenya"
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
							className: "mt-0.5 size-4 shrink-0 text-accent",
							"aria-hidden": true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm leading-relaxed text-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold",
									children: "Response time"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"We aim to reply within three working days."
							]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "mt-8 rounded-lg bg-muted p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-sm font-bold text-primary",
						children: "Before you write"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm leading-relaxed text-muted-foreground",
						children: "For an evaluation, tell us which system, who it serves, and what decision you are trying to make. That is enough to start."
					})]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EnquiryForm, {})]
		})
	});
}
//#endregion
export { ContactPage as component };
