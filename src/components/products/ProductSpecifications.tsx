import type { ProductSpecification } from "@/types/catalogue";

type ProductSpecificationsProps = {
  description: string;
  specifications?: ProductSpecification[];
  verificationNote?: string;
};

export function ProductSpecifications({
  description,
  specifications,
  verificationNote,
}: ProductSpecificationsProps) {
  const validSpecs = (specifications || []).filter(
    (s) => s.label.trim() && s.value.trim()
  );

  return (
    <div className="space-y-3 text-[13px] leading-relaxed [overflow-wrap:anywhere]">
      <p>{description}</p>
      {validSpecs.length > 0 && (
        <dl className="divide-y divide-ink/10 border-y border-ink/10">
          {validSpecs.map((spec) => (
            <div
              key={spec.label}
              className="grid grid-cols-[42%_1fr] gap-3 py-1.5"
            >
              <dt className="text-muted">
                {spec.label}
              </dt>
              <dd className="font-medium text-ink">
                {spec.value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {verificationNote && (
        <p className="text-xs leading-relaxed text-muted">
          {verificationNote}
        </p>
      )}
    </div>
  );
}
