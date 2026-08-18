"use client";

import { FormEvent, useState } from "react";
import { site } from "@/content/site";

export function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const company = String(data.get("company") ?? "");
    const message = String(data.get("message") ?? "");
    const body = `Name: ${name}\nCompany: ${company}\n\n${message}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      `Enquiry from ${name || "the website"}`,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <section id="contact" className="border-t border-white/10 py-24">
      <div className="container-page grid gap-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 className="section-title mt-4">{site.contact.title}</h2>
          <p className="mt-5 max-w-md text-slate-300">{site.contact.body}</p>
          <dl className="mt-8 space-y-3 text-sm text-slate-400">
            <div>
              <dt className="sr-only">Email</dt>
              <dd>
                <a href={`mailto:${site.email}`} className="hover:text-gold">
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="sr-only">Phone</dt>
              <dd>{site.phone}</dd>
            </div>
            <div>
              <dt className="sr-only">Address</dt>
              <dd>{site.address}</dd>
            </div>
          </dl>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-white/10 bg-ink-soft p-6"
        >
          <div className="grid gap-4">
            <label className="text-sm text-slate-300">
              Name
              <input
                name="name"
                required
                className="mt-2 w-full rounded-md border border-white/15 bg-ink px-3 py-2 text-white outline-none focus:border-gold"
              />
            </label>
            <label className="text-sm text-slate-300">
              Company
              <input
                name="company"
                className="mt-2 w-full rounded-md border border-white/15 bg-ink px-3 py-2 text-white outline-none focus:border-gold"
              />
            </label>
            <label className="text-sm text-slate-300">
              How can we help?
              <textarea
                name="message"
                required
                rows={5}
                className="mt-2 w-full rounded-md border border-white/15 bg-ink px-3 py-2 text-white outline-none focus:border-gold"
              />
            </label>
          </div>
          <button
            type="submit"
            className="mt-6 w-full rounded-md bg-gold px-6 py-3 text-sm font-semibold text-ink transition hover:bg-gold-light"
          >
            Send enquiry
          </button>
          <p className="mt-3 text-xs text-slate-500" role="status">
            {sent
              ? "Your email client should now be open with the message ready to send."
              : "Submitting opens your email client with the message pre-filled."}
          </p>
        </form>
      </div>
    </section>
  );
}
