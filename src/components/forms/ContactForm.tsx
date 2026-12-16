"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Info, Loader2 } from "lucide-react";
import {
  contactFormSchema,
  type ContactFormValues,
} from "@/lib/validations/enquiry";
import { submitEnquiry } from "@/lib/api/enquiries";
import type { EnquirySubmissionResponse } from "@/types/catalogue";
import { Button } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function ContactForm() {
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
      companyName: "",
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
        mobileNumber: values.mobileNumber,
        email: values.email || undefined,
        companyName: values.companyName || undefined,
        subject: values.subject,
        message: values.message,
        sourcePage:
          typeof window !== "undefined"
            ? window.location.pathname
            : "/contact-us",
        submittedAt: new Date().toISOString(),
      });

      setSubmitState({ status: "success", response });
      reset();
    } catch (error) {
      setSubmitState({
        status: "error",
        errorMessage:
          error instanceof Error
            ? error.message
            : "Unable to submit your enquiry at this moment. Please call or WhatsApp our team directly.",
      });
    }
  };

  return (
    <div className="rounded-[4px] border border-border-stone bg-pure-white p-6 sm:p-8 lg:p-10">
      <div className="mb-6 space-y-2 border-b border-border-stone pb-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-wakefield-green">
          Send a Message
        </p>
        <h2 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.015em] text-ink">
          Contact Wakefield
        </h2>
        <p className="text-[15px] text-muted">
          Share your enquiry and our team will respond with the information you
          need.
        </p>
      </div>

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
              Send Another Message
            </Button>
            <WhatsAppButton label="Chat on WhatsApp" />
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-fullName"
                className="mb-1.5 block text-[14px] font-semibold text-ink"
              >
                Full Name <span className="text-red-700">*</span>
              </label>
              <input
                id="contact-fullName"
                type="text"
                autoComplete="name"
                {...register("fullName")}
                aria-invalid={Boolean(errors.fullName)}
                className="h-12 w-full rounded-[4px] border border-border-stone bg-pure-white px-3.5 text-[15px] text-ink focus:border-wakefield-green focus:outline-none"
                placeholder="Your full name"
              />
              {errors.fullName && (
                <p className="mt-1.5 text-[13px] text-red-700" role="alert">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-mobileNumber"
                className="mb-1.5 block text-[14px] font-semibold text-ink"
              >
                Mobile Number <span className="text-red-700">*</span>
              </label>
              <input
                id="contact-mobileNumber"
                type="tel"
                autoComplete="tel"
                {...register("mobileNumber")}
                aria-invalid={Boolean(errors.mobileNumber)}
                className="h-12 w-full rounded-[4px] border border-border-stone bg-pure-white px-3.5 text-[15px] text-ink focus:border-wakefield-green focus:outline-none"
                placeholder="+91 98765 43210"
              />
              {errors.mobileNumber && (
                <p className="mt-1.5 text-[13px] text-red-700" role="alert">
                  {errors.mobileNumber.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block text-[14px] font-semibold text-ink"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                {...register("email")}
                aria-invalid={Boolean(errors.email)}
                className="h-12 w-full rounded-[4px] border border-border-stone bg-pure-white px-3.5 text-[15px] text-ink focus:border-wakefield-green focus:outline-none"
                placeholder="you@example.com"
              />
              {errors.email && (
                <p className="mt-1.5 text-[13px] text-red-700" role="alert">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-companyName"
                className="mb-1.5 block text-[14px] font-semibold text-ink"
              >
                Company / Business Name
              </label>
              <input
                id="contact-companyName"
                type="text"
                autoComplete="organization"
                {...register("companyName")}
                className="h-12 w-full rounded-[4px] border border-border-stone bg-pure-white px-3.5 text-[15px] text-ink focus:border-wakefield-green focus:outline-none"
                placeholder="Optional"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="mb-1.5 block text-[14px] font-semibold text-ink"
            >
              Subject <span className="text-red-700">*</span>
            </label>
            <input
              id="contact-subject"
              type="text"
              {...register("subject")}
              aria-invalid={Boolean(errors.subject)}
              className="h-12 w-full rounded-[4px] border border-border-stone bg-pure-white px-3.5 text-[15px] text-ink focus:border-wakefield-green focus:outline-none"
              placeholder="e.g., Showroom visit, product enquiry, dealer enquiry"
            />
            {errors.subject && (
              <p className="mt-1.5 text-[13px] text-red-700" role="alert">
                {errors.subject.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-1.5 block text-[14px] font-semibold text-ink"
            >
              Message <span className="text-red-700">*</span>
            </label>
            <textarea
              id="contact-message"
              rows={5}
              {...register("message")}
              aria-invalid={Boolean(errors.message)}
              className="w-full rounded-[4px] border border-border-stone bg-pure-white p-3.5 text-[15px] text-ink focus:border-wakefield-green focus:outline-none"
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
            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={submitState.status === "submitting"}
              className="w-full sm:w-auto"
            >
              {submitState.status === "submitting" ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Submitting...
                </span>
              ) : (
                "Submit Enquiry"
              )}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
