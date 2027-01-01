"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import {
  contactFormSchema,
  type ContactFormValues,
} from "@/lib/validations/enquiry";
import { enquiryEnabled } from "@/config/contact";
import { EnquiryOptions } from "./EnquiryOptions";
import { submitEnquiry } from "@/lib/api/enquiries";
import type { EnquirySubmissionResponse } from "@/types/catalogue";
import { Button } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { FoldSend } from "@/components/motion/FoldSend";

export function ContactForm() {
  const submitButtonRef = useRef<HTMLButtonElement | null>(null);
  const responseRef = useRef<EnquirySubmissionResponse | null>(null);
  const [submitState, setSubmitState] = useState<{
    status: "idle" | "submitting" | "success" | "error";
    response?: EnquirySubmissionResponse;
    errorMessage?: string;
  }>({ status: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      mobileNumber: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    if (submitState.status === "submitting") return;
    setSubmitState({ status: "submitting" });

    try {
      const response = await submitEnquiry({
        enquiryType: "general-contact",
        fullName: values.fullName,
        mobileNumber: values.mobileNumber || "",
        email: values.email || undefined,
        subject: values.subject || undefined,
        message: values.message,
        sourcePage:
          typeof window !== "undefined"
            ? window.location.pathname
            : "/contact-us",
        submittedAt: new Date().toISOString(),
      });

      responseRef.current = response;
      reset();
    } catch (error) {
      setSubmitState({
        status: "error",
        errorMessage:
          error instanceof Error
            ? error.message
            : "Unable to submit your enquiry at this moment. Please call or WhatsApp our team directly.",
      });
      throw error;
    }
  };

  const validateAndSubmit = async () => {
    let invalid = false;
    await handleSubmit(onSubmit, () => {
      invalid = true;
    })();
    if (invalid) throw new Error("Please complete the required fields.");
  };

  if (!enquiryEnabled) {
    return (
      <div className="max-w-lg">
        <h2 className="text-2xl font-semibold tracking-tight">Talk to our showroom team</h2>
        <p className="mt-3 text-muted">Ask about products, availability or a showroom visit on WhatsApp.</p>
        <EnquiryOptions />
      </div>
    );
  }

  return (
    <div>
      {submitState.status === "success" && submitState.response ? (
        <div
          role="status"
          className="space-y-4 rounded-[4px] border border-wakefield-green/30 bg-pale-sage/40 p-6"
        >
          <div className="flex items-start gap-3">
            {submitState.response.mode === "live" ? (
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-wakefield-green"
                aria-hidden="true"
              />
            ) : (
              <Info
                className="mt-0.5 h-5 w-5 shrink-0 text-wakefield-green"
                aria-hidden="true"
              />
            )}
            <div className="space-y-2">
              <p className="text-[16px] font-semibold text-ink">
                {submitState.response.mode === "live"
                  ? "Enquiry Received"
                  : "Form Validated (Live Submission Not Configured)"}
              </p>
              <p className="text-[14px] leading-[1.6] text-ink/85">
                {submitState.response.message}
              </p>
              {submitState.response.referenceId && (
                <p className="text-[12px] font-medium text-muted">
                  Reference: {submitState.response.referenceId}
                </p>
              )}
            </div>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setSubmitState({ status: "idle" })}
            >
              Send Another Enquiry
            </Button>
            <WhatsAppButton label="Chat on WhatsApp" />
          </div>
        </div>
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            submitButtonRef.current?.click();
          }}
          noValidate
          className="space-y-8"
        >
          <div className="grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label
                htmlFor="contact-fullName"
                className="mb-2 block text-[11px] font-medium uppercase tracking-[0.1em] text-muted"
              >
                Name <span className="text-red-700">*</span>
              </label>
              <input
                id="contact-fullName"
                type="text"
                autoComplete="name"
                {...register("fullName")}
                aria-invalid={Boolean(errors.fullName)}
                className="h-12 w-full rounded-none border-0 border-b border-ink/25 bg-transparent px-0 text-[16px] text-ink placeholder:text-muted/55 focus:border-ink focus:outline-none focus:ring-0"
                placeholder="Your name"
              />
              {errors.fullName && (
                <p className="mt-1.5 text-[13px] text-red-700" role="alert">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block text-[11px] font-medium uppercase tracking-[0.1em] text-muted"
              >
                Email <span className="text-muted">(optional)</span>
              </label>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                {...register("email")}
                aria-invalid={Boolean(errors.email)}
                className="h-12 w-full rounded-none border-0 border-b border-ink/25 bg-transparent px-0 text-[16px] text-ink placeholder:text-muted/55 focus:border-ink focus:outline-none focus:ring-0"
                placeholder="Email address"
              />
              {errors.email && (
                <p className="mt-1.5 text-[13px] text-red-700" role="alert">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-mobileNumber"
                className="mb-2 block text-[11px] font-medium uppercase tracking-[0.1em] text-muted"
              >
                Phone Number <span className="text-red-700">*</span>
              </label>
              <input
                id="contact-mobileNumber"
                type="tel"
                autoComplete="tel"
                {...register("mobileNumber")}
                aria-invalid={Boolean(errors.mobileNumber)}
                className="h-12 w-full rounded-none border-0 border-b border-ink/25 bg-transparent px-0 text-[16px] text-ink placeholder:text-muted/55 focus:border-ink focus:outline-none focus:ring-0"
                placeholder="Phone number"
              />
              {errors.mobileNumber && (
                <p className="mt-1.5 text-[13px] text-red-700" role="alert">
                  {errors.mobileNumber.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="mb-2 block text-[11px] font-medium uppercase tracking-[0.1em] text-muted"
            >
              Subject <span className="text-muted">(optional)</span>
            </label>
            <select
              id="contact-subject"
              {...register("subject")}
              aria-invalid={Boolean(errors.subject)}
              className="h-12 w-full rounded-none border-0 border-b border-ink/25 bg-transparent px-0 text-[16px] text-ink focus:border-ink focus:outline-none focus:ring-0"
            >
              <option value="">Choose a subject</option>
              <option value="New product enquiry">Product enquiry</option>
              <option value="Project enquiry">Project enquiry</option>
              <option value="Showroom visit">Showroom visit</option>
              <option value="Partnership">Partnership</option>
              <option value="Jobs">Jobs</option>
              <option value="Something else">Something else</option>
            </select>
            {errors.subject && (
              <p className="mt-1.5 text-[13px] text-red-700" role="alert">
                {errors.subject.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-2 block text-[11px] font-medium uppercase tracking-[0.1em] text-muted"
            >
              Message <span className="text-red-700">*</span>
            </label>
            <textarea
              id="contact-message"
              rows={5}
              {...register("message")}
              aria-invalid={Boolean(errors.message)}
              className="w-full resize-y rounded-none border-0 border-b border-ink/25 bg-transparent px-0 py-3 text-[16px] text-ink placeholder:text-muted/55 focus:border-ink focus:outline-none focus:ring-0"
              placeholder="Tell us about the products or project requirements you would like to discuss..."
            />
            {errors.message && (
              <p className="mt-1.5 text-[13px] text-red-700" role="alert">
                {errors.message.message}
              </p>
            )}
          </div>

          {submitState.status === "error" && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-[4px] border border-red-200 bg-red-50 p-4 text-[14px] text-red-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{submitState.errorMessage}</span>
            </div>
          )}

          <div className="pt-2">
            <FoldSend
              ref={submitButtonRef}
              onSend={validateAndSubmit}
              onSuccess={() => {
                if (responseRef.current) {
                  setSubmitState({ status: "success", response: responseRef.current });
                  responseRef.current = null;
                }
              }}
              disabled={submitState.status === "submitting"}
              label="Submit enquiry"
              pendingLabel="Sending"
              successLabel="Sent"
              retryLabel="Try again"
            />
          </div>
        </form>
      )}
    </div>
  );
}
