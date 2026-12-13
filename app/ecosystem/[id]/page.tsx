import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ecosystems, type Dpi, dpiLayerLabels, dpiStatusLabels } from "@/data/ecosystems";
import DpiIcon from "@/components/shared/DpiIcon";
import InternalWorkspace from "@/components/internal/InternalWorkspace";

const layerLabels: Record<Dpi["layer"], string> = dpiLayerLabels;

const statusStyles: Record<
  Dpi["status"],
  { label: string; className: string; summary: string }
> = {
  online: {
    label: "Online",
    className: "border-emerald-400/30 bg-emerald-500/15 text-emerald-200",
    summary: "This DPI already has a public operational surface.",
  },
  coming: {
    label: "Coming",
    className: "border-amber-400/30 bg-amber-500/15 text-amber-200",
    summary:
      "This DPI is part of the V9.2 target architecture and is being prepared for deployment.",
  },
  offline: {
    label: "Offline",
    className: "border-rose-400/30 bg-rose-500/15 text-rose-200",
    summary:
      "This DPI is defined in the ecosystem but does not yet expose a public platform.",
  },
  foundation: {
    label: dpiStatusLabels.foundation,
    className: "border-cyan-400/30 bg-cyan-500/15 text-cyan-200",
    summary:
      "This DPI acts as shared infrastructure for other ecosystem services.",
  },
  planned: {
    label: dpiStatusLabels.planned,
    className: "border-amber-400/30 bg-amber-500/15 text-amber-200",
    summary: "The v9.2 capability register lists this workspace as planned.",
  },
  unspecified: {
    label: dpiStatusLabels.unspecified,
    className: "border-slate-300/20 bg-slate-400/10 text-slate-200",
    summary: "The reviewed project sources do not specify an operational status.",
  },
};

function getRelatedDpis(current: Dpi) {
  const relatedIds = new Set(current.relatedIds ?? []);
  return ecosystems.filter((dpi) => dpi.isListed !== false && relatedIds.has(dpi.id));
}

export async function generateStaticParams() {
  return ecosystems.map((dpi) => ({ id: dpi.id }));
}

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const dpi = ecosystems.find((item) => item.id === id);

  if (!dpi) {
    return { title: "DPI Not Found – NdaY" };
  }

  return {
    title: `${dpi.name} – NdaY DPI Ecosystems`,
    description: dpi.description,
  };
}

export default async function EcosystemDetailPage({ params }: PageProps) {
  const { id } = await params;
  const dpi = ecosystems.find((item) => item.id === id);

  if (!dpi) notFound();

  const status = statusStyles[dpi.status];
  const related = getRelatedDpis(dpi);
  const isInternal = dpi.id === "internal";

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="border-b border-white/10 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.18),transparent_42%)]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Link
            href="/ecosystem"
            className="inline-flex items-center gap-2 text-sm text-cyan-300 transition hover:text-cyan-200"
          >
            ← Back to ecosystem registry
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.5fr_0.8fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-300">
                {layerLabels[dpi.layer]}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-3xl shadow-[0_10px_30px_rgba(0,0,0,0.25)]"
                  aria-hidden="true"
                >
                  <DpiIcon dpi={dpi} className="h-12 w-12" emojiClassName="text-3xl" />
                </div>

                <span
                  className={`inline-flex items-center rounded-full border px-4 py-2 text-sm font-medium ${status.className}`}
                >
                  {status.label}
                </span>

                {dpi.isFoundation && (
                  <span className="inline-flex items-center rounded-full border border-sky-400/30 bg-sky-500/15 px-4 py-2 text-sm font-medium text-sky-200">
                    Shared infrastructure
                  </span>
                )}

                {isInternal && (
                  <span className="inline-flex items-center rounded-full border border-slate-300/30 bg-slate-500/15 px-4 py-2 text-sm font-medium text-slate-200">
                    Internal workspace
                  </span>
                )}
              </div>

              <h1 className="mt-8 text-4xl font-bold tracking-tight md:text-6xl">{dpi.name}</h1>

              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/72">{dpi.description}</p>

              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-white/55">{status.summary}</p>

              {isInternal && (
                <div className="mt-6 max-w-3xl rounded-2xl border border-slate-300/15 bg-slate-400/10 p-5 text-sm leading-relaxed text-slate-100/90">
                  NdaY&apos;Internal is the institutional operating workspace for NdaY&apos; Enterprise. It should manage
                  programmes, projects, activities, resources, outputs, outcomes and impact through evidence-based
                  governance rather than simple task tracking.
                </div>
              )}

              <div className="mt-8 flex flex-wrap gap-4">
                {dpi.url ? (
                  <a
                    href={dpi.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-cyan-500/20 px-6 py-3 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-500/30"
                  >
                    Open live platform ↗
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white/60">
                    No external platform URL is listed in the reviewed source data
                  </span>
                )}

                <Link
                  href="/architecture"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/10"
                >
                  View V9.2 architecture
                </Link>
              </div>
            </div>

            <aside className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_18px_50px_rgba(0,0,0,0.25)] backdrop-blur-sm">
              <h2 className="text-lg font-semibold text-white">Registry snapshot</h2>
              <dl className="mt-6 space-y-5 text-sm text-white/75">
                <div>
                  <dt className="text-white/45">Layer</dt>
                  <dd className="mt-1 text-base text-white">{layerLabels[dpi.layer]}</dd>
                </div>
                <div>
                  <dt className="text-white/45">Status</dt>
                  <dd className="mt-1 text-base text-white">{status.label}</dd>
                </div>
                {dpi.maturity && (
                  <div>
                    <dt className="text-white/45">Maturity</dt>
                    <dd className="mt-1 text-base text-white">{dpi.maturity}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-white/45">Internal reference</dt>
                  <dd className="mt-1 break-all text-base text-cyan-200">{dpi.learnMore}</dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {isInternal ? (
        <InternalWorkspace />
      ) : (
        <section className="mx-auto grid max-w-6xl gap-8 px-6 py-14 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-8">
            {(dpi.modules?.length ?? 0) > 0 && (
              <section className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
                <h2 className="text-2xl font-semibold text-white">Key modules</h2>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {dpi.modules?.map((module) => (
                    <div
                      key={module}
                      className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/75"
                    >
                      {module}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {(dpi.evolutionSteps?.length ?? 0) > 0 && (
              <section className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
                <h2 className="text-2xl font-semibold text-white">Evolution path</h2>
                <ol className="mt-6 space-y-3">
                  {dpi.evolutionSteps?.map((step, index) => (
                    <li
                      key={step}
                      className="flex gap-4 rounded-2xl border border-white/10 bg-black/20 p-4"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyan-500/20 text-sm font-semibold text-cyan-200">
                        {index + 1}
                      </span>
                      <span className="pt-1 text-sm leading-relaxed text-white/78">{step}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}
          </div>

          <div className="space-y-8">
            {(dpi.beneficiaries || dpi.interoperability) && (
              <section className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
                <h2 className="text-2xl font-semibold text-white">Operational context</h2>
                <div className="mt-6 space-y-5 text-sm leading-relaxed text-white/75">
                  {dpi.beneficiaries && (
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">
                        Beneficiaries
                      </h3>
                      <p className="mt-2">{dpi.beneficiaries}</p>
                    </div>
                  )}
                  {dpi.interoperability && (
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">
                        Interoperability
                      </h3>
                      <p className="mt-2">{dpi.interoperability}</p>
                    </div>
                  )}
                </div>
              </section>
            )}

            <section className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
              <h2 className="text-2xl font-semibold text-white">Architecture fit</h2>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-white/75">
                <p>
                  This detail page positions <span className="font-semibold text-white">{dpi.name}</span> inside the
                  V9.2 layered ecosystem so it can be understood as part of the shared DPI registry rather than as an
                  isolated application.
                </p>
                <p>
                  The layer assignment comes from the current ecosystem registry. Operational maturity, live platform
                  access and interoperability notes should continue to be maintained from the same data source.
                </p>
              </div>
            </section>

            {related.length > 0 && (
              <section className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
                <h2 className="text-2xl font-semibold text-white">Related in this layer</h2>
                <div className="mt-6 space-y-4">
                  {related.map((item) => (
                    <Link
                      key={item.id}
                      href={item.learnMore}
                      className="block rounded-2xl border border-white/10 bg-black/20 p-4 transition hover:bg-black/30"
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-2xl" aria-hidden="true">
                          {item.icon.startsWith("/") ? "◉" : item.icon}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-white">{item.name}</p>
                          <p className="mt-1 text-sm text-white/60">{item.description}</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
        </section>
      )}
    </main>
  );
}
