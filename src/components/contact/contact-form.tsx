"use client";

import { useState, type FormEvent } from "react";

import { ArrowRightIcon, CheckIcon } from "@/components/ui/icons";

type FormStatus = "idle" | "sending" | "success" | "error";

const fieldClasses =
  "w-full rounded-[0.85rem] border border-paper/35 bg-white/[0.045] px-4 py-3 text-sm leading-6 text-paper placeholder:text-paper/55 transition-[border-color,background-color,box-shadow] duration-200 focus:border-teal-soft focus:bg-white/[0.065] focus:outline-none focus:ring-2 focus:ring-teal-soft/25";

const labelClasses =
  "mb-2 block font-mono text-[10px] font-medium uppercase tracking-[0.15em] text-paper/65";

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (status === "sending") {
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      organisation: String(formData.get("organisation") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
      website: String(formData.get("website") ?? "").trim(),
    };

    setStatus("sending");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;

      if (!response.ok || !data?.ok) {
        throw new Error(
          data?.error ||
            "We couldn't send your message just now. Please try again shortly.",
        );
      }

      form.reset();
      setStatus("success");
    } catch (caughtError) {
      setStatus("error");
      setError(
        caughtError instanceof Error && caughtError.message
          ? caughtError.message
          : "We couldn't send your message just now. Please check your connection and try again.",
      );
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex h-full min-h-[28rem] flex-col justify-center rounded-[1.25rem] border border-paper/12 bg-white/[0.045] p-6 sm:p-8"
      >
        <span className="flex size-12 items-center justify-center rounded-full bg-teal-soft text-navy">
          <CheckIcon className="size-5" />
        </span>
        <p className="mt-6 font-mono text-[10px] font-medium uppercase tracking-[0.17em] text-teal-soft">
          Enquiry sent
        </p>
        <h3 className="mt-3 text-balance font-display text-[2.5rem] leading-[0.96] tracking-[-0.02em] text-paper">
          Thank you — <em className="text-teal-soft">message sent.</em>
        </h3>
        <p className="mt-4 max-w-[29rem] text-sm leading-6 text-paper/70">
          Your message is on its way to the CCC AI Solutions team. We&apos;ll
          reply to the email address you shared.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setError("");
          }}
          className="group mt-6 inline-flex w-fit items-center gap-2 py-2 text-[13px] font-semibold text-paper"
        >
          <span className="border-b border-paper/30 pb-0.5 transition-colors duration-300 group-hover:border-teal-soft">
            Send another message
          </span>
          <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </button>
      </div>
    );
  }

  return (
    <div className="h-full rounded-[1.25rem] border border-paper/12 bg-white/[0.045] p-6 sm:p-8">
      <p className="font-mono text-[10px] font-medium uppercase tracking-[0.17em] text-teal-soft">
        Project enquiry
      </p>
      <h3 className="mt-3 text-balance font-display text-[2.15rem] leading-[0.98] tracking-[-0.02em] text-paper sm:text-[2.45rem]">
        Start a conversation
      </h3>
      <p className="mt-3 max-w-[33rem] text-sm leading-6 text-paper/65">
        Share a little about what you&apos;re working on. The more concrete the
        workflow, the more useful our first reply will be.
      </p>

      <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className={labelClasses}>
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              minLength={2}
              maxLength={100}
              autoComplete="name"
              placeholder="Your name"
              className={fieldClasses}
            />
          </div>
          <div>
            <label htmlFor="contact-email" className={labelClasses}>
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              maxLength={254}
              autoComplete="email"
              placeholder="you@company.com"
              className={fieldClasses}
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-organisation" className={labelClasses}>
            Organisation <span className="normal-case tracking-normal">(optional)</span>
          </label>
          <input
            id="contact-organisation"
            name="organisation"
            type="text"
            maxLength={120}
            autoComplete="organization"
            placeholder="Where do you work?"
            className={fieldClasses}
          />
        </div>

        <div>
          <label htmlFor="contact-message" className={labelClasses}>
            What would you like to improve?
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            minLength={10}
            maxLength={5000}
            rows={5}
            placeholder="What are you trying to improve? Where does it get stuck today? What would a useful outcome look like?"
            className={`${fieldClasses} min-h-[9.5rem] resize-y`}
          />
        </div>

        <div aria-hidden="true" className="sr-only">
          <label htmlFor="contact-website">Leave this field empty</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {status === "error" ? (
          <p
            role="alert"
            className="rounded-[0.85rem] border border-[#e8a999]/35 bg-[#e8a999]/[0.09] px-4 py-3 text-sm leading-6 text-[#f3c5ba]"
          >
            {error}
          </p>
        ) : null}

        <div className="mt-1 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={status === "sending"}
            className="group inline-flex min-h-[3.25rem] w-fit items-center gap-4 rounded-full bg-paper py-2 pl-6 pr-2.5 text-[13px] font-semibold tracking-[0.005em] text-navy transition-colors duration-300 hover:bg-teal-soft focus-visible:outline-teal-soft disabled:cursor-wait disabled:opacity-70"
          >
            <span>{status === "sending" ? "Sending..." : "Send enquiry"}</span>
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-navy text-paper transition-transform duration-300 group-hover:translate-x-0.5">
              <ArrowRightIcon className="size-4" />
            </span>
          </button>
          <p className="max-w-[19rem] text-[11.5px] leading-5 text-paper/60">
            Your details are only used to reply to this enquiry.
          </p>
        </div>
      </form>
    </div>
  );
}
