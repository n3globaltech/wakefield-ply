import type { ProductSpecification } from "@/types/catalogue";

type ProductSpecificationsProps = {
  specifications?: ProductSpecification[];
  verificationNote?: string;
};

export function ProductSpecifications({
  specifications,
  verificationNote,
}: ProductSpecificationsProps) {
  const validSpecs = (specifications || []).filter(
    (s) => s.label.trim() && s.value.trim()
  );

  if (validSpecs.length === 0 && !verificationNote) {
    return null;
  }

  return (
    <div className="space-y-4">
      {validSpecs.length > 0 && (
        <dl className="divide-y divide-border-stone rounded-[4px] border border-border-stone bg-pure-white">
          {validSpecs.map((spec) => (
            <div
              key={spec.label}
              className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-3 sm:gap-4"
            >
              <dt className="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">
                {spec.label}
              </dt>
              <dd className="text-[15px] font-medium text-ink sm:col-span-2">
                {spec.value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {verificationNote && (
        <p className="rounded-[4px] border border-border-stone bg-soft-stone/70 px-4 py-3 text-[13px] leading-[1.55] text-muted">
          {verificationNote}
        </p>
      )}
    </div>
  );
}
