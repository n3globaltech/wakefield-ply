"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, AlertCircle, Loader2, Info } from "lucide-react";
import {
  productEnquirySchema,
  type ProductEnquiryValues,
} from "@/lib/validations/enquiry";
import { enquiryEnabled } from "@/config/contact";
import { EnquiryOptions } from "./EnquiryOptions";
import { submitEnquiry } from "@/lib/api/enquiries";
import type { EnquirySubmissionResponse } from "@/types/catalogue";
import { Button } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

type EnquiryFormProps = {
  productId: string;
  productSlug: string;
  productName: string;
  categoryName: string;
  brandName?: string;
};

export function EnquiryForm({
  productId,
  productSlug,
  productName,
  categoryName,
  brandName,
}: EnquiryFormProps) {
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
  } = useForm<ProductEnquiryValues>({
    resolver: zodResolver(productEnquirySchema),
    defaultValues: {
      fullName: "",
      mobileNumber: "",
      email: "",
      companyName: "",
      quantity: "",
      message: `Please share product details, specifications and availability for ${productName}.`,
    },
  });

  const onSubmit = async (values: ProductEnquiryValues) => {
    if (submitState.status === "submitting") return;
    setSubmitState({ status: "submitting" });

    try {
      const response = await submitEnquiry({
        enquiryType: "product-enquiry",
        fullName: values.fullName,
        mobileNumber: values.mobileNumber,
        email: values.email || undefined,
        companyName: values.companyName || undefined,
        category: categoryName,
        productName,
        productId,
        productSlug,
        brand: brandName,
        quantity: values.quantity || undefined,
        message: values.message,
        sourcePage:
          typeof window !== "undefined"
            ? window.location.pathname
            : `/product/${productSlug}`,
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
            : "We could not submit your enquiry right now. Please try again or contact us via phone or WhatsApp.",
      });
    }
  };

  return (
    <div className="rounded-[4px] border border-border-stone bg-pure-white p-6 sm:p-8 lg:p-10">
      <div className="mb-6 space-y-2 border-b border-border-stone pb-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-wakefield-green">
          Product Enquiry
        </p>
        <h2 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.015em] text-ink">
          Enquire About {productName}
        </h2>
        <p className="text-[15px] text-muted">
          Category: <span className="font-medium text-ink">{categoryName}</span>
          {brandName && (
            <>
              {" · "}Brand:{" "}
              <span className="font-medium text-ink">{brandName}</span>
            </>
          )}
        </p>
      </div>

      {!enquiryEnabled ? (
        <EnquiryOptions message={`Hello Wakefield, I would like to enquire about ${productName} (${[brandName, categoryName].filter(Boolean).join(" · ")}).`} />
      ) : submitState.status === "success" && submitState.response ? (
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
                  ? "Enquiry Submitted"
                  : "Enquiry Validated (Live Endpoint Not Configured)"}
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
            <WhatsAppButton
              message={`Hello Wakefield, I would like to enquire about ${productName} (${categoryName}).`}
              label="Message on WhatsApp"
            />
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
          {/* Prefilled read-only context summary */}
          <div className="grid grid-cols-1 gap-4 rounded-[4px] bg-warm-white p-4 sm:grid-cols-2">
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                Selected Product
              </span>
              <span className="mt-1 block text-[14px] font-semibold text-ink">
                {productName}
              </span>
            </div>
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                Product Category
              </span>
              <span className="mt-1 block text-[14px] font-semibold text-ink">
                {categoryName}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="prod-enq-name"
                className="mb-1.5 block text-[14px] font-semibold text-ink"
              >
                Full Name <span className="text-red-700">*</span>
              </label>
              <input
                id="prod-enq-name"
                type="text"
                autoComplete="name"
                {...register("fullName")}
                aria-invalid={Boolean(errors.fullName)}
                className="h-12 w-full rounded-[4px] border border-border-stone bg-pure-white px-3.5 text-[15px] text-ink transition-colors focus:border-wakefield-green focus:outline-none"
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
                htmlFor="prod-enq-phone"
                className="mb-1.5 block text-[14px] font-semibold text-ink"
              >
                Mobile Number <span className="text-red-700">*</span>
              </label>
              <input
                id="prod-enq-phone"
                type="tel"
                autoComplete="tel"
                {...register("mobileNumber")}
                aria-invalid={Boolean(errors.mobileNumber)}
                className="h-12 w-full rounded-[4px] border border-border-stone bg-pure-white px-3.5 text-[15px] text-ink transition-colors focus:border-wakefield-green focus:outline-none"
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
                htmlFor="prod-enq-email"
                className="mb-1.5 block text-[14px] font-semibold text-ink"
              >
                Email Address
              </label>
              <input
                id="prod-enq-email"
                type="email"
                autoComplete="email"
                {...register("email")}
                aria-invalid={Boolean(errors.email)}
                className="h-12 w-full rounded-[4px] border border-border-stone bg-pure-white px-3.5 text-[15px] text-ink transition-colors focus:border-wakefield-green focus:outline-none"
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
                htmlFor="prod-enq-company"
                className="mb-1.5 block text-[14px] font-semibold text-ink"
              >
                Company / Business Name
              </label>
              <input
                id="prod-enq-company"
                type="text"
                autoComplete="organization"
                {...register("companyName")}
                className="h-12 w-full rounded-[4px] border border-border-stone bg-pure-white px-3.5 text-[15px] text-ink transition-colors focus:border-wakefield-green focus:outline-none"
                placeholder="Optional"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="prod-enq-qty"
              className="mb-1.5 block text-[14px] font-semibold text-ink"
            >
              Quantity / Requirement
            </label>
            <input
              id="prod-enq-qty"
              type="text"
              {...register("quantity")}
              className="h-12 w-full rounded-[4px] border border-border-stone bg-pure-white px-3.5 text-[15px] text-ink transition-colors focus:border-wakefield-green focus:outline-none"
              placeholder="e.g., 25 sheets, 10 sets, residential project"
            />
          </div>

          <div>
            <label
              htmlFor="prod-enq-message"
              className="mb-1.5 block text-[14px] font-semibold text-ink"
            >
              Requirement Details <span className="text-red-700">*</span>
            </label>
            <textarea
              id="prod-enq-message"
              rows={4}
              {...register("message")}
              aria-invalid={Boolean(errors.message)}
              className="w-full rounded-[4px] border border-border-stone bg-pure-white p-3.5 text-[15px] text-ink transition-colors focus:border-wakefield-green focus:outline-none"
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

          <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-2">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={submitState.status === "submitting"}
            >
              {submitState.status === "submitting" ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Submitting Enquiry...
                </span>
              ) : (
                "Submit Product Enquiry"
              )}
            </Button>

            <WhatsAppButton
              message={`Hello Wakefield, I would like to enquire about ${productName} (${categoryName}).`}
              label="Enquire via WhatsApp"
            />
          </div>
        </form>
      )}
    </div>
  );
}
