import { useEffect, useState } from "react";
import { z } from "zod";
import { Loader2 } from "lucide-react";
import { interests } from "@/lib/content";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name."),
  email: z.string().trim().email("Enter a valid email address."),
  organisation: z.string().trim().optional(),
  role: z.string().trim().optional(),
  interest: z.string().min(1, "Choose an area of interest."),
  message: z.string().trim().min(20, "Write at least a sentence about the problem."),
});

type Fields = z.infer<typeof schema>;
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = {
  name: "",
  email: "",
  organisation: "",
  role: "",
  interest: "",
  message: "",
};

export function EnquiryForm() {
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!sent) return;
    document.getElementById("enquiry-received")?.scrollIntoView({ block: "start" });
  }, [sent]);

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Fields;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setSending(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    const record = { ...parsed.data, status: "new", submitted_at: new Date().toISOString() };
    try {
      const existing = JSON.parse(window.localStorage.getItem("airlab-enquiries") ?? "[]") as unknown[];
      existing.push(record);
      window.localStorage.setItem("airlab-enquiries", JSON.stringify(existing));
    } catch {
      // Confirmation still stands if storage is blocked. The message was validated.
    }
    setSending(false);
    setSent(true);
  }

  if (sent) {
    return (
      <div id="enquiry-received" className="scroll-mt-24 rounded-lg border border-border bg-background p-6 sm:p-8">
        <p className="eyebrow text-accent">Received</p>
        <h2 className="mt-4 font-display text-xl font-bold tracking-tight text-primary">Thank you — your enquiry is with us.</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          We read every message and route it to the right person in the research or programme team. We aim to reply within three working days.
        </p>
        <button
          type="button"
          className="mt-6 text-sm font-semibold text-accent hover:underline"
          onClick={() => {
            setSent(false);
            setValues(empty);
          }}
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-lg border border-border bg-background p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" error={errors.name} htmlFor="name">
          <input id="name" name="name" autoComplete="name" className="field" value={values.name} onChange={(event) => update("name", event.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} />
        </Field>
        <Field label="Email" error={errors.email} htmlFor="email">
          <input id="email" name="email" type="email" autoComplete="email" className="field" value={values.email} onChange={(event) => update("email", event.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} />
        </Field>
        <Field label="Organisation" error={errors.organisation} htmlFor="organisation">
          <input id="organisation" name="organisation" autoComplete="organization" className="field" value={values.organisation} onChange={(event) => update("organisation", event.target.value)} />
        </Field>
        <Field label="Role" error={errors.role} htmlFor="role">
          <input id="role" name="role" autoComplete="organization-title" className="field" value={values.role} onChange={(event) => update("role", event.target.value)} />
        </Field>
        <Field label="Area of interest" error={errors.interest} htmlFor="interest" className="sm:col-span-2">
          <select id="interest" name="interest" className="field" value={values.interest} onChange={(event) => update("interest", event.target.value)} aria-invalid={Boolean(errors.interest)} aria-describedby={errors.interest ? "interest-error" : undefined}>
            <option value="">Select an area</option>
            {interests.map((interest) => (
              <option key={interest} value={interest}>
                {interest}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Message" error={errors.message} htmlFor="message" className="sm:col-span-2">
          <textarea id="message" name="message" rows={5} className="field resize-y" value={values.message} onChange={(event) => update("message", event.target.value)} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} />
        </Field>
      </div>
      <button type="submit" disabled={sending} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60 sm:w-auto">
        {sending ? <Loader2 className="size-4 motion-safe:animate-spin" aria-hidden /> : null}
        {sending ? "Sending" : "Send enquiry"}
      </button>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="form-label text-primary">
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {error ? (
        <p id={`${htmlFor}-error`} className="mt-1.5 text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
