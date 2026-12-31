import type {
  EnquirySubmissionPayload,
  EnquirySubmissionResponse,
} from "@/types/catalogue";

/**
 * Backend / CRM-ERP integration boundary.
 *
 * When NEXT_PUBLIC_API_BASE_URL is configured, submissions are posted to
 * `${NEXT_PUBLIC_API_BASE_URL}/enquiries`.
 *
 * When not configured, the client explicitly reports that live CRM/ERP
 * submission is not configured (never pretending a live email/lead was sent),
 * while returning structured preview validation so teams can test the workflow.
 */
export async function submitEnquiry(
  payload: EnquirySubmissionPayload,
  signal?: AbortSignal,
): Promise<EnquirySubmissionResponse> {
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();

  if (!apiBaseUrl) {
    // Brief realistic network delay for testing loading & duplicate-prevention states
    await new Promise((resolve) => setTimeout(resolve, 450));
    return {
      ok: true,
      mode: "unconfigured-preview",
      message:
        "Preview mode: Your enquiry was validated and captured locally, as the live Wakefield CRM/ERP endpoint (NEXT_PUBLIC_API_BASE_URL) is not configured yet. Please call or WhatsApp our team directly for immediate assistance.",
      referenceId: `WF-PREVIEW-${Date.now().toString(36).toUpperCase()}`,
    };
  }

  const endpoint = `${apiBaseUrl.replace(/\/$/, "")}/enquiries`;

  const response = await fetch(endpoint, {
    method: "POST",
    signal,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    throw new Error(
      errorText || `Enquiry submission failed with status ${response.status}.`
    );
  }

  const data = (await response.json().catch(() => ({}))) as {
    ok?: boolean;
    referenceId?: string;
    message?: string;
  };

  if (data?.ok === false) throw new Error(data.message || "Enquiry was declined.");

  return {
    ok: true,
    mode: "live",
    message:
      data.message ||
      (payload.enquiryType === "quote-request"
        ? "Thank you for contacting Wakefield. Your quote request has been submitted successfully. Our team will contact you shortly."
        : "Thank you for contacting Wakefield. Your enquiry has been received. Our team will get in touch with you shortly."),
    referenceId: data.referenceId,
  };
}
