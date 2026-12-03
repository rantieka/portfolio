"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import {
  contactSchema,
  type ContactFormValues,
} from "@/lib/validations/contact";
import { siteConfig } from "@/data/portfolio";

export function ContactForm() {
  const [submitState, setSubmitState] = useState<{
    status: "idle" | "success" | "error";
    message?: string;
  }>({ status: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      website: "",
    },
    mode: "onTouched",
  });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState({ status: "idle" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await response.json()) as {
        success: boolean;
        message?: string;
      };

      if (!response.ok || !payload.success) {
        setSubmitState({
          status: "error",
          message:
            payload.message ??
            "Something went wrong while sending your message. Please try again.",
        });
        return;
      }

      setSubmitState({
        status: "success",
        message:
          payload.message ??
          "Thank you for reaching out! Your message has been received.",
      });
      reset();
    } catch {
      setSubmitState({
        status: "error",
        message: "Network error. Please check your connection and try again.",
      });
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 border-t border-border-subtle/80 bg-surface-soft/55"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Contact Intro */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-widest text-accent uppercase">
              06 / Contact
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Let&apos;s build something{" "}
              <span className="font-serif italic font-medium text-accent">
                lovely
              </span>{" "}
              together.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              Looking for an experienced Front-End Developer for your product or team?
              Feel free to reach out directly or send a message through the form.
            </p>

            <div className="mt-8 rounded-3xl border border-border-subtle bg-surface p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-surface-blush text-accent">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs text-subtle">Direct Email</p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-sm font-medium text-foreground transition-colors hover:text-accent"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Validated Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-border-subtle bg-surface p-7 sm:p-9 shadow-[0_12px_40px_-18px_rgba(181,101,118,0.12)]">
              <AnimatePresence mode="wait">
                {submitState.status === "success" ? (
                  <motion.div
                    key="success-panel"
                    role="status"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="py-10 text-center"
                  >
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-surface-blush text-accent">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h3 className="mt-5 text-xl font-semibold text-foreground">
                      Message Sent
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm text-muted">
                      {submitState.message}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitState({ status: "idle" })}
                      className="mt-7 inline-flex items-center justify-center rounded-full border border-border-strong bg-surface px-5 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    aria-label="Contact form"
                    className="space-y-5"
                  >
                    {/* Honeypot field to trap automated spam bots */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
                    >
                      <input
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        {...register("website")}
                      />
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      {/* Name Field */}
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-xs font-medium text-foreground"
                        >
                          Your Name
                        </label>
                        <input
                          id="name"
                          type="text"
                          placeholder="Jane Doe"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? "name-error" : undefined}
                          {...register("name")}
                          className={`mt-2 w-full rounded-2xl border bg-background px-4 py-3 text-sm text-foreground placeholder:text-subtle/75 transition-colors focus:outline-hidden ${
                            errors.name
                              ? "border-accent focus:border-accent"
                              : "border-border-subtle focus:border-accent"
                          }`}
                        />
                        {errors.name && (
                          <p
                            id="name-error"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs text-accent"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.name.message}</span>
                          </p>
                        )}
                      </div>

                      {/* Email Field */}
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-medium text-foreground"
                        >
                          Email Address
                        </label>
                        <input
                          id="email"
                          type="email"
                          placeholder="jane@example.com"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? "email-error" : undefined}
                          {...register("email")}
                          className={`mt-2 w-full rounded-2xl border bg-background px-4 py-3 text-sm text-foreground placeholder:text-subtle/75 transition-colors focus:outline-hidden ${
                            errors.email
                              ? "border-accent focus:border-accent"
                              : "border-border-subtle focus:border-accent"
                          }`}
                        />
                        {errors.email && (
                          <p
                            id="email-error"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs text-accent"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.email.message}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Subject Field */}
                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-xs font-medium text-foreground"
                      >
                        Subject
                      </label>
                      <input
                        id="subject"
                        type="text"
                        placeholder="Front-End opportunity or project inquiry"
                        aria-invalid={Boolean(errors.subject)}
                        aria-describedby={errors.subject ? "subject-error" : undefined}
                        {...register("subject")}
                        className={`mt-2 w-full rounded-2xl border bg-background px-4 py-3 text-sm text-foreground placeholder:text-subtle/75 transition-colors focus:outline-hidden ${
                          errors.subject
                            ? "border-accent focus:border-accent"
                            : "border-border-subtle focus:border-accent"
                        }`}
                      />
                      {errors.subject && (
                        <p
                          id="subject-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-accent"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.subject.message}</span>
                        </p>
                      )}
                    </div>

                    {/* Message Field */}
                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-medium text-foreground"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        placeholder="Tell me a little about the role, project scope, or timeline..."
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? "message-error" : undefined}
                        {...register("message")}
                        className={`mt-2 w-full resize-y rounded-2xl border bg-background px-4 py-3 text-sm text-foreground placeholder:text-subtle/75 transition-colors focus:outline-hidden ${
                          errors.message
                            ? "border-accent focus:border-accent"
                            : "border-border-subtle focus:border-accent"
                        }`}
                      />
                      {errors.message && (
                        <p
                          id="message-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-accent"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.message.message}</span>
                        </p>
                      )}
                    </div>

                    {submitState.status === "error" && (
                      <div
                        role="alert"
                        className="flex items-center gap-2 rounded-2xl border border-accent/30 bg-surface-blush px-4 py-3 text-xs text-accent"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <span>{submitState.message}</span>
                      </div>
                    )}

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-accent px-7 py-3 text-sm font-medium text-white shadow-xs transition-all duration-200 hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <span>Send Message</span>
                            <Send className="h-4 w-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
