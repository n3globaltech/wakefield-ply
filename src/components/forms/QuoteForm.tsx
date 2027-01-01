"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  CheckCircle2,
  Info,
  Loader2,
  Paperclip,
} from "lucide-react";
import {
  categoryNames,
  quoteFormSchema,
  type QuoteFormValues,
} from "@/lib/validations/enquiry";
import { enquiryEnabled } from "@/config/contact";
import { EnquiryOptions } from "./EnquiryOptions";
import { submitEnquiry } from "@/lib/api/enquiries";
import type { EnquirySubmissionResponse } from "@/types/catalogue";
import { Button } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function QuoteForm() {
  const searchParams = useSearchParams();
  const paramCategory = searchParams.get("category") || "";
  const paramProduct = searchParams.get("product") || "";
  const paramBrand = searchParams.get("brand") || "";
  const paramSlug = searchParams.get("slug") || "";

  const matchedCategory =
    categoryNames.find(
      (c) => c.toLowerCase() === paramCategory.trim().toLowerCase()
    ) || "";

  const [attachmentName, setAttachmentName] = useState<string>("");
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
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      fullName: "",
      mobileNumber: "",
      email: "",
      companyName: "",
      category: matchedCategory,
      productName: paramProduct,
      brand: paramBrand,
      quantity: "",
      message: paramProduct
        ? `Requesting quotation and availability details for ${paramProduct}.`
        : "",
      consent: false,
    },
  });

  const onSubmit = async (values: QuoteFormValues) => {
    if (submitState.status === "submitting") return;
    setSubmitState({ status: "submitting" });

    try {
      const response = await submitEnquiry({
        enquiryType: "quote-request",
        fullName: values.fullName,
        mobileNumber: values.mobileNumber,
        email: values.email || undefined,
        companyName: values.companyName || undefined,
        category: values.category,
        productName: values.productName || undefined,
        productSlug: paramSlug || undefined,
        brand: values.brand || undefined,
        quantity: values.quantity || undefined,
        message: values.message,
        attachmentName: attachmentName || undefined,
        consent: values.consent,
        sourcePage:
          typeof window !== "undefined"
            ? window.location.pathname + window.location.search
            : "/request-a-quote",
        submittedAt: new Date().toISOString(),
      });

      setSubmitState({ status: "success", response });
      reset();
      setAttachmentName("");
    } catch (error) {
      setSubmitState({
        status: "error",
        errorMessage:
          error instanceof Error
            ? error.message
            : "We could not submit your quote request right now. Please try again or reach us via phone or WhatsApp.",
      });
    }
  };

  if (!enquiryEnabled) {
    const selection = [paramProduct, paramBrand, paramCategory].filter(Boolean).join(" · ");
    return (
      <div className="rounded border border-border-stone p-6 sm:p-8">
        <h1 className="text-3xl font-semibold tracking-tight">Request a quote</h1>
        {selection && <p className="mt-3 break-words font-medium">{selection}</p>}
        <p className="mt-3 text-muted">Share your requirements, quantity and location on WhatsApp.</p>
        <EnquiryOptions message={selection
          ? `Hello Wakefield, please send me a quote for ${selection}.`
          : "Hello Wakefield, I would like to request a quote."} />
      </div>
    );
  }

  return (
    <div className="rounded-[4px] border border-border-stone bg-pure-white p-6 sm:p-8 lg:p-10">
      <div className="mb-6 space-y-2 border-b border-border-stone pb-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-wakefield-green">
          Quotation Assistance
        </p>
        <h2 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.015em] text-ink">
          Tell Us About Your Requirements
        </h2>
        <p className="text-[15px] text-muted">
          Complete the form below and our sales team will get in touch with
          relevant product options and quotation assistance.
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
                  ? "Quote Request Submitted"
                  : "Quote Request Validated (Live Submission Not Configured)"}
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
              Submit Another Request
            </Button>
            <WhatsAppButton label="Follow Up on WhatsApp" />
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="quote-fullName"
                className="mb-1.5 block text-[14px] font-semibold text-ink"
              >
                Full Name <span className="text-red-700">*</span>
              </label>
              <input
                id="quote-fullName"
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
                htmlFor="quote-mobileNumber"
                className="mb-1.5 block text-[14px] font-semibold text-ink"
              >
                Mobile Number <span className="text-red-700">*</span>
              </label>
              <input
                id="quote-mobileNumber"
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
                htmlFor="quote-email"
                className="mb-1.5 block text-[14px] font-semibold text-ink"
              >
                Email Address
              </label>
              <input
                id="quote-email"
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
                htmlFor="quote-companyName"
                className="mb-1.5 block text-[14px] font-semibold text-ink"
              >
                Company / Business Name
              </label>
              <input
                id="quote-companyName"
                type="text"
                autoComplete="organization"
                {...register("companyName")}
                className="h-12 w-full rounded-[4px] border border-border-stone bg-pure-white px-3.5 text-[15px] text-ink focus:border-wakefield-green focus:outline-none"
                placeholder="Optional (architect, contractor, firm)"
              />
            </div>

            <div>
              <label
                htmlFor="quote-category"
                className="mb-1.5 block text-[14px] font-semibold text-ink"
              >
                Product Category <span className="text-red-700">*</span>
              </label>
              <select
                id="quote-category"
                {...register("category")}
                aria-invalid={Boolean(errors.category)}
                className="h-12 w-full rounded-[4px] border border-border-stone bg-pure-white px-3.5 text-[15px] text-ink focus:border-wakefield-green focus:outline-none"
              >
                <option value="">Select a category</option>
                {categoryNames.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p className="mt-1.5 text-[13px] text-red-700" role="alert">
                  {errors.category.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="quote-productName"
                className="mb-1.5 block text-[14px] font-semibold text-ink"
              >
                Product Name
              </label>
              <input
                id="quote-productName"
                type="text"
                {...register("productName")}
                className="h-12 w-full rounded-[4px] border border-border-stone bg-pure-white px-3.5 text-[15px] text-ink focus:border-wakefield-green focus:outline-none"
                placeholder="Optional (e.g., Gurjan Signature Architect Ply)"
              />
            </div>

            <div>
              <label
                htmlFor="quote-brand"
                className="mb-1.5 block text-[14px] font-semibold text-ink"
              >
                Preferred Brand
              </label>
              <input
                id="quote-brand"
                type="text"
                {...register("brand")}
                className="h-12 w-full rounded-[4px] border border-border-stone bg-pure-white px-3.5 text-[15px] text-ink focus:border-wakefield-green focus:outline-none"
                placeholder="Optional (e.g., Ozone)"
              />
            </div>

            <div>
              <label
                htmlFor="quote-quantity"
                className="mb-1.5 block text-[14px] font-semibold text-ink"
              >
                Quantity / Requirement
              </label>
              <input
                id="quote-quantity"
                type="text"
                {...register("quantity")}
                className="h-12 w-full rounded-[4px] border border-border-stone bg-pure-white px-3.5 text-[15px] text-ink focus:border-wakefield-green focus:outline-none"
                placeholder="Optional (e.g., 40 sheets, 12 locks)"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="quote-message"
              className="mb-1.5 block text-[14px] font-semibold text-ink"
            >
              Project or Requirement Details <span className="text-red-700">*</span>
            </label>
            <textarea
              id="quote-message"
              rows={5}
              {...register("message")}
              aria-invalid={Boolean(errors.message)}
              className="w-full rounded-[4px] border border-border-stone bg-pure-white p-3.5 text-[15px] text-ink focus:border-wakefield-green focus:outline-none"
              placeholder="Share thicknesses, finishes, project location or timeline details..."
            />
            {errors.message && (
              <p className="mt-1.5 text-[13px] text-red-700" role="alert">
                {errors.message.message}
              </p>
            )}
          </div>

          {/* Optional Reference File Upload */}
          <div>
            <label
              htmlFor="quote-attachment"
              className="mb-1.5 block text-[14px] font-semibold text-ink"
            >
              Upload Reference Image or Document (Optional)
            </label>
            <label
              htmlFor="quote-attachment"
              className="flex min-h-[52px] cursor-pointer items-center justify-between gap-3 rounded-[4px] border border-dashed border-border-stone bg-warm-white/70 px-4 py-3 text-[14px] text-muted transition-colors hover:border-wakefield-green"
            >
              <span className="inline-flex items-center gap-2 truncate">
                <Paperclip className="h-4 w-4 shrink-0 text-wakefield-green" aria-hidden="true" />
                <span className="truncate">
                  {attachmentName || "Attach BOQ, drawing, or reference image (PDF, JPG, PNG)"}
                </span>
              </span>
              <span className="shrink-0 text-[12px] font-semibold text-wakefield-green">
                Choose File
              </span>
            </label>
            <input
              id="quote-attachment"
              type="file"
              accept="image/*,.pdf,.doc,.docx,.xls,.xlsx"
              className="sr-only"
              onChange={(e) => {
                const file = e.target.files?.[0];
                setAttachmentName(file ? file.name : "");
              }}
            />
          </div>

          {/* Privacy Consent */}
          <div className="space-y-1.5">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                {...register("consent")}
                className="mt-1 h-4 w-4 rounded border-border-stone accent-wakefield-green"
              />
              <span className="text-[13px] leading-[1.55] text-muted">
                I agree to let Wakefield Plywoods Impex Pvt. Ltd. contact me
                regarding this quote request in accordance with the{" "}
                <Link
                  href="/privacy-policy"
                  className="font-semibold text-wakefield-green underline underline-offset-2"
                >
                  Privacy Policy
                </Link>
                . <span className="text-red-700">*</span>
              </span>
            </label>
            {errors.consent && (
              <p className="text-[13px] text-red-700" role="alert">
                {errors.consent.message}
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

          <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-2">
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
                  Submitting Quote Request...
                </span>
              ) : (
                "Submit Quote Request"
              )}
            </Button>

            <WhatsAppButton
              message="Hello Wakefield, I would like to request a product quotation."
              label="Quote via WhatsApp"
            />
          </div>
        </form>
      )}
    </div>
  );
}
