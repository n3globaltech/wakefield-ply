"use client";

import { useState } from "react";
import { FileText } from "lucide-react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

type EnquiryOptionsProps = {
  message?: string;
  onSelectForm?: () => void;
};

export function EnquiryOptions({ message, onSelectForm }: EnquiryOptionsProps) {
  const [showNotice, setShowNotice] = useState(false);

  return (
    <div className="mt-5 grid gap-3">
      <WhatsAppButton message={message} label="WhatsApp" />
      <button type="button" onClick={onSelectForm ?? (() => setShowNotice(true))}
        className="flex min-h-12 cursor-pointer flex-wrap items-center justify-center gap-2 rounded-[3px] border border-ink/30 text-sm font-semibold hover:bg-ink/5">
        <FileText size={17} aria-hidden="true" /> Enquiry form
        {!onSelectForm && (
          <span className="rounded-full bg-ink/5 px-2 py-1 text-xs font-medium text-muted">Coming soon</span>
        )}
      </button>
      {showNotice && (
        <p role="status" className="text-center text-sm text-muted">
          For now, please use WhatsApp for all enquiries, quotes and orders.
        </p>
      )}
    </div>
  );
}
