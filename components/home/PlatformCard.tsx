import Link from "next/link";
import type { Dpi, DpiStatus } from "@/data/ecosystems";
import { dpiStatusLabels, ecosystems } from "@/data/ecosystems";

type PlatformCardProps = Pick<
  Dpi,
  | "name"
  | "icon"
  | "image"
  | "description"
  | "url"
  | "status"
  | "modules"
  | "beneficiaries"
  | "interoperability"
  | "maturity"
  | "evolutionSteps"
  | "isFoundation"
  | "relatedIds"
> & {
  label: string;
  detailHref: string;
  className?: string;
};

const statusStyles: Record<DpiStatus, string> = {
  online: "border-emerald-400/30 bg-emerald-500/15 text-emerald-200",
  coming: "border-amber-400/30 bg-amber-500/15 text-amber-200",
  offline: "border-rose-400/30 bg-rose-500/15 text-rose-200",
  foundation: "border-cyan-400/30 bg-cyan-500/15 text-cyan-200",
  planned: "border-amber-400/30 bg-amber-500/15 text-amber-200",
  unspecified: "border-slate-300/20 bg-slate-400/10 text-slate-200",
};

export default function PlatformCard({
  name,
  icon,
  image,
  description,
  url,
  status,
  modules = [],
  beneficiaries,
  interoperability,
  maturity,
  evolutionSteps = [],
  isFoundation = false,
  relatedIds = [],
  label,
  detailHref,
  className = "",
}: PlatformCardProps) {
  const hasDetails = Boolean(
    modules.length || beneficiaries || interoperability || maturity || evolutionSteps.length || relatedIds.length || status === "unspecified",
  );
  const related = ecosystems.filter((dpi) => dpi.isListed !== false && relatedIds.includes(dpi.id));

  return (
    <article
      className={`flex h-full flex-col rounded-2xl border bg-white/5 p-5 text-white backdrop-blur-sm transition hover:bg-white/10 ${
        isFoundation ? "border-cyan-300/30 ring-1 ring-cyan-300/10" : "border-white/10"
      } ${className}`}
    >
      <div className="flex items-start gap-4">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt="" loading="lazy" className="h-14 w-14 shrink-0 rounded-xl bg-white/5 object-contain p-1" />
        ) : (
          <span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/5 text-2xl">
            {icon}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <h3 className="text-lg font-semibold text-white">
              <Link href={detailHref} className="rounded-sm hover:text-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300">
                {name}
              </Link>
            </h3>
            <span className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${statusStyles[status]}`}>
              {dpiStatusLabels[status]}
            </span>
          </div>
          <p className="mt-1 text-xs font-medium text-cyan-200/80">{label}</p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-white/75">{description}</p>

      {hasDetails && (
        <details className="mt-4 border-t border-white/10 pt-3 text-sm text-white/70">
          <summary className="cursor-pointer font-medium text-cyan-200 outline-offset-4">View source details</summary>
          <div className="mt-3 space-y-3 text-xs leading-relaxed">
            {modules.length > 0 && (
              <div>
                <strong className="text-white">Listed capabilities:</strong>
                <ul className="mt-1 list-inside list-disc space-y-1">
                  {modules.map((module) => <li key={module}>{module}</li>)}
                </ul>
              </div>
            )}
            {beneficiaries && <p><strong className="text-white">Beneficiaries:</strong> {beneficiaries}</p>}
            {interoperability && <p><strong className="text-white">Documented relationship:</strong> {interoperability}</p>}
            <div>
              <strong className="text-white">Related DPIs named in the source:</strong>
              {related.length ? (
                <div className="mt-2 flex flex-wrap gap-2">
                  {related.map((dpi) => (
                    <Link key={dpi.id} href={dpi.learnMore} className="rounded-full border border-white/15 px-3 py-1 text-cyan-100 hover:bg-white/10">
                      {dpi.name}
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="mt-1">No specific related DPI is listed in the reviewed source data.</p>
              )}
            </div>
            {maturity && <p><strong className="text-white">Maturity:</strong> {maturity}</p>}
            {evolutionSteps.length > 0 && (
              <p><strong className="text-white">Source-listed evolution steps:</strong> {evolutionSteps.join(" · ")}</p>
            )}
          </div>
        </details>
      )}

      <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
        <Link href={detailHref} className="inline-flex min-h-10 items-center rounded-full bg-cyan-500/20 px-4 py-2 text-xs font-semibold text-cyan-100 transition hover:bg-cyan-500/30">
          View role &amp; connections
        </Link>
        {url ? (
          <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white/80 transition hover:bg-white/10">
            Open listed site ↗
          </a>
        ) : (
          <span aria-disabled="true" className="inline-flex min-h-10 items-center rounded-full border border-white/10 px-4 py-2 text-xs text-white/45">
            No external URL listed
          </span>
        )}
      </div>
    </article>
  );
}
