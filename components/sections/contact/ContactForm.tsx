"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { LogoMark } from "@/components/logo/LogoMark";
import { playLogoAnimation } from "@/components/logo/playLogoAnimation";
import { contactSchema, industryOptions, serviceOptions, type ContactInput } from "@/lib/contactSchema";
import { contactPage } from "@/content/site";

const field =
  "w-full rounded-xl border border-white/10 bg-navy-900/70 px-4 py-3.5 text-[15px] text-white placeholder:text-mist/60 transition-colors focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/30 aria-[invalid=true]:border-red-400";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", company: "", email: "", phone: "", industry: "", service: "", message: "", website: "" },
  });

  const onSubmit = async (data: ContactInput) => {
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("done");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="relative min-h-[560px] overflow-hidden rounded-3xl border border-white/[0.08] bg-navy-800/60 p-6 sm:p-10">
      <AnimatePresence mode="wait">
        {status === "done" ? (
          <Success key="done" onReset={() => setStatus("idle")} />
        ) : (
          <motion.form
            key="form"
            id="contact-form"
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            className="grid gap-5 sm:grid-cols-2"
          >
            <Field label="Name" error={errors.name?.message} id="name">
              <input id="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} {...register("name")} />
            </Field>
            <Field label="Company" error={errors.company?.message} id="company">
              <input id="company" autoComplete="organization" className={field} aria-invalid={!!errors.company} aria-describedby={errors.company ? "company-error" : undefined} {...register("company")} />
            </Field>
            <Field label="Email" error={errors.email?.message} id="email">
              <input id="email" type="email" autoComplete="email" className={field} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} {...register("email")} />
            </Field>
            <Field label="Phone (optional)" error={errors.phone?.message} id="phone">
              <input id="phone" type="tel" autoComplete="tel" className={field} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined} {...register("phone")} />
            </Field>
            <Field label="Industry" error={errors.industry?.message} id="industry">
              <select id="industry" className={field} aria-invalid={!!errors.industry} aria-describedby={errors.industry ? "industry-error" : undefined} {...register("industry")}>
                <option value="">Select an industry</option>
                {industryOptions.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Service interest" error={errors.service?.message} id="service">
              <select id="service" className={field} aria-invalid={!!errors.service} aria-describedby={errors.service ? "service-error" : undefined} {...register("service")}>
                <option value="">Select a service area</option>
                {serviceOptions.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </Field>
            <div className="sm:col-span-2">
              <Field label="Message" error={errors.message?.message} id="message">
                <textarea id="message" rows={5} className={`${field} resize-y`} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} {...register("message")} />
              </Field>
            </div>
            {/* Honeypot */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
            </div>
            <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-mist">We only use your details to reply to your enquiry.</p>
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-teal px-7 py-3 text-[15px] font-semibold text-navy transition-colors hover:bg-teal-light disabled:opacity-60"
              >
                {status === "sending" ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-navy/30 border-t-navy" aria-hidden="true" /> Sending…
                  </>
                ) : (
                  "Send message"
                )}
              </button>
            </div>
            <p role="status" aria-live="polite" className="text-sm text-red-300 sm:col-span-2">
              {status === "error" ? "Something went wrong. Please try again or contact us on WhatsApp." : ""}
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({ label, error, id, children }: { label: string; error?: string; id: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-white">
        {label}
      </label>
      {children}
      <AnimatePresence>
        {error ? (
          <motion.p id={`${id}-error`} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1.5 text-sm text-red-300">
            {error}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function Success({ onReset }: { onReset: () => void }) {
  return (
    <motion.div
      role="status"
      aria-live="polite"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center"
    >
      <motion.div
        initial={{ scale: 0, rotate: -120 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 160, damping: 14, delay: 0.1 }}
        onAnimationComplete={() => playLogoAnimation(document.querySelector<SVGSVGElement>("#success-mark"))}
      >
        <LogoMark id="success-mark" className="h-24 w-24" />
      </motion.div>
      <motion.svg viewBox="0 0 24 24" className="mt-6 h-10 w-10 text-teal" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 0.6 }} />
      </motion.svg>
      <h2 className="mt-4 font-display text-3xl font-bold">{contactPage.successTitle}</h2>
      <p className="mt-3 max-w-sm text-mist">{contactPage.successBody}</p>
      <button type="button" onClick={onReset} className="mt-8 text-sm font-semibold text-teal-light underline-offset-4 hover:underline">
        Send another message
      </button>
    </motion.div>
  );
}
