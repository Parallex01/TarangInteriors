import { useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import Photo from "../components/Photo";
import { IMG } from "../data/images";

const PROJECT_TYPES = [
  "Residential interior",
  "Hospitality or boutique stay",
  "Renovation",
  "Furniture and styling",
  "Not sure yet",
];
const BUDGETS = ["Under ₹25 lakh", "₹25–50 lakh", "₹50 lakh–1 crore", "Above ₹1 crore"];
const SLOTS = ["10:00 AM", "12:00 PM", "3:00 PM", "5:00 PM"];
const MODES = ["Video call", "Studio visit"];

const STEPS = [
  ["Share your brief", "Tell us about the space, your timeline and a rough budget."],
  ["We get back to you", "Within two working days we confirm your time or suggest another."],
  ["Meet for 45 minutes", "We talk through your ideas, the site and how we would approach it."],
];

const INITIAL = {
  name: "",
  email: "",
  phone: "",
  type: "",
  location: "",
  budget: "",
  date: "",
  slot: "",
  mode: "Video call",
  message: "",
};

const inputCls =
  "w-full rounded-xl border border-ink/15 bg-cream px-4 py-3 text-sm text-ink outline-none transition placeholder:text-muted/60 focus:border-clay focus:ring-2 focus:ring-clay/30 aria-[invalid=true]:border-red-700/60";

function Field({ label, error, optional, children, htmlFor }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 flex items-baseline justify-between text-[13px] text-ink">
        <span>{label}</span>
        {optional && <span className="text-[11px] text-muted">Optional</span>}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-1.5 text-xs text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}

function Choice({ options, value, onChange, name }) {
  return (
    <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={name}>
      {options.map((o) => (
        <button
          key={o}
          type="button"
          role="radio"
          aria-checked={value === o}
          onClick={() => onChange(o)}
          className={`rounded-full border px-4 py-2 text-[13px] transition-all duration-300 ${
            value === o
              ? "border-ink bg-ink text-cream"
              : "border-ink/20 bg-cream text-ink hover:border-ink/50"
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

function Success({ data, onReset }) {
  const first = data.name.trim().split(" ")[0];
  return (
    <div className="animate-fade-up text-center">
      <svg viewBox="0 0 52 52" className="mx-auto h-16 w-16" aria-hidden="true">
        <circle cx="26" cy="26" r="24" fill="none" stroke="#b9805f" strokeWidth="2" strokeDasharray="151" strokeDashoffset="151">
          <animate attributeName="stroke-dashoffset" from="151" to="0" dur="0.8s" fill="freeze" />
        </circle>
        <path d="M15 27l8 8 14-16" fill="none" stroke="#9a6446" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="36" strokeDashoffset="36">
          <animate attributeName="stroke-dashoffset" from="36" to="0" dur="0.5s" begin="0.7s" fill="freeze" />
        </path>
      </svg>

      <h2 className="mt-6 font-serif text-3xl">Thank you, {first}</h2>
      <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted">
        We have your request. We will email you at <span className="text-ink">{data.email}</span> within two
        working days to confirm your consultation.
      </p>

      <dl className="mx-auto mt-8 max-w-sm space-y-2 rounded-2xl border border-ink/10 bg-sand/60 p-5 text-left text-[13px]">
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Project</dt>
          <dd>{data.type}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Format</dt>
          <dd>{data.mode}</dd>
        </div>
        {data.date && (
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Preferred time</dt>
            <dd>
              {new Date(data.date + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
              {data.slot ? `, ${data.slot}` : ""}
            </dd>
          </div>
        )}
      </dl>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="rounded-full bg-ink px-6 py-3 text-[13px] text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-clay-deep">
          Back to home
        </Link>
        <button
          type="button"
          onClick={onReset}
          className="rounded-full border border-ink/25 px-6 py-3 text-[13px] transition-all duration-300 hover:-translate-y-0.5 hover:border-ink"
        >
          Book another
        </button>
      </div>
    </div>
  );
}

export default function BookConsultation() {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | done | error

  const today = new Date().toISOString().split("T")[0];
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const pick = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email address, like name@example.com.";
    if (form.phone && !/^[+()\d\s-]{7,}$/.test(form.phone)) e.phone = "Enter a valid phone number.";
    if (!form.type) e.type = "Choose the kind of project.";
    return e;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      document.getElementById(Object.keys(e)[0])?.focus();
      return;
    }

    setStatus("sending");
    try {
      // TODO: send the form somewhere real. For example, with Formspree:
      // const res = await fetch("https://formspree.io/f/YOUR_ID", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json", Accept: "application/json" },
      //   body: JSON.stringify(form),
      // });
      // if (!res.ok) throw new Error("Request failed");
      await new Promise((r) => setTimeout(r, 900)); // simulated delay until a backend is connected
      setStatus("done");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setStatus("error");
    }
  };

  const reset = () => {
    setForm(INITIAL);
    setErrors({});
    setStatus("idle");
  };

  return (
    <section className="mx-auto max-w-6xl px-6 py-14 md:py-20">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        {/* Left: what to expect */}
        <div>
          <Reveal>
            <Link to="/" className="link-draw inline-block text-[13px] text-muted transition-colors hover:text-ink">
              ← Back to home
            </Link>
            <h1 className="mt-6 font-serif text-4xl leading-tight md:text-5xl">Book a consultation</h1>
            <p className="mt-5 max-w-md leading-relaxed text-muted">
              Tell us about your space and we will set up a 45-minute conversation. There is no cost and no
              obligation. We just want to understand what you are imagining.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <ol className="mt-10 space-y-6">
              {STEPS.map(([title, text], i) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full border border-clay/50 font-serif text-lg text-clay-deep">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl">{title}</h3>
                    <p className="mt-1 max-w-sm text-sm leading-relaxed text-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={200} className="mt-10 grid grid-cols-[1fr_auto] items-end gap-6">
            <div className="space-y-2 text-sm text-muted">
              <p>
                <span className="text-ink">Email</span>
                <br />
                hello@tarang-interiors.com
              </p>
              <p>
                <span className="text-ink">Phone</span>
                <br />
                +91 00000 00000
              </p>
              <p>
                <span className="text-ink">Studio hours</span>
                <br />
                Monday to Saturday, 10 AM to 6 PM
              </p>
            </div>
            <Photo
              src={IMG.niche}
              alt="Plaster niche with a stone bench"
              className="hidden aspect-[4/5] w-32 rounded-t-[999px] sm:block"
              imgClass="transition-transform duration-700 hover:scale-110"
            />
          </Reveal>
        </div>

        {/* Right: form */}
        <Reveal delay={100}>
          <div className="rounded-3xl border border-ink/10 bg-cream p-6 shadow-xl shadow-ink/5 sm:p-9">
            {status === "done" ? (
              <Success data={form} onReset={reset} />
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-5">
                <h2 className="font-serif text-2xl">Your details</h2>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full name" htmlFor="name" error={errors.name}>
                    <input id="name" type="text" autoComplete="name" value={form.name} onChange={set("name")} aria-invalid={!!errors.name} placeholder="Aarav Sharma" className={inputCls} />
                  </Field>
                  <Field label="Email" htmlFor="email" error={errors.email}>
                    <input id="email" type="email" autoComplete="email" value={form.email} onChange={set("email")} aria-invalid={!!errors.email} placeholder="name@example.com" className={inputCls} />
                  </Field>
                  <Field label="Phone" htmlFor="phone" error={errors.phone} optional>
                    <input id="phone" type="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} aria-invalid={!!errors.phone} placeholder="+91 98765 43210" className={inputCls} />
                  </Field>
                  <Field label="Project location" htmlFor="location" optional>
                    <input id="location" type="text" value={form.location} onChange={set("location")} placeholder="City or region" className={inputCls} />
                  </Field>
                </div>

                <h2 className="pt-2 font-serif text-2xl">Your project</h2>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Type of project" htmlFor="type" error={errors.type}>
                    <select id="type" value={form.type} onChange={set("type")} aria-invalid={!!errors.type} className={inputCls}>
                      <option value="">Choose one</option>
                      {PROJECT_TYPES.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Approximate budget" htmlFor="budget" optional>
                    <select id="budget" value={form.budget} onChange={set("budget")} className={inputCls}>
                      <option value="">Choose a range</option>
                      {BUDGETS.map((b) => (
                        <option key={b}>{b}</option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field label="Tell us about the space" htmlFor="message" optional>
                  <textarea id="message" rows={4} value={form.message} onChange={set("message")} placeholder="Size, style you like, timeline, anything that helps us prepare." className={`${inputCls} resize-y`} />
                </Field>

                <h2 className="pt-2 font-serif text-2xl">Pick a time</h2>

                <Field label="How would you like to meet?">
                  <Choice name="Meeting format" options={MODES} value={form.mode} onChange={pick("mode")} />
                </Field>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Preferred date" htmlFor="date" optional>
                    <input id="date" type="date" min={today} value={form.date} onChange={set("date")} className={inputCls} />
                  </Field>
                  <Field label="Preferred time" optional>
                    <Choice name="Preferred time" options={SLOTS} value={form.slot} onChange={pick("slot")} />
                  </Field>
                </div>

                {status === "error" && (
                  <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-900">
                    We could not send your request. Check your connection and try again.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-clay-deep disabled:cursor-wait disabled:opacity-70 disabled:hover:translate-y-0"
                >
                  {status === "sending" ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-cream/40 border-t-cream" aria-hidden="true" />
                      Sending
                    </>
                  ) : (
                    "Request consultation"
                  )}
                </button>
                <p className="text-center text-[11px] text-muted">We only use your details to arrange the consultation.</p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
