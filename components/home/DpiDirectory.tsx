"use client";

import { useMemo, useState } from "react";
import PlatformCard from "@/components/home/PlatformCard";
import { dpiLayerLabels, ecosystems, type DpiLayer } from "@/data/ecosystems";

type FilterValue = "all" | DpiLayer;

const filters: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "foundation", label: "Foundation" },
  { value: "territorial-governance", label: "Territorial" },
  { value: "sectoral", label: "Sectoral" },
  { value: "cross-cutting", label: "Cross-cutting" },
];

const publicDpis = ecosystems.filter((dpi) => dpi.isListed !== false);

export default function DpiDirectory() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [query, setQuery] = useState("");

  const visibleDpis = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return publicDpis.filter((dpi) => {
      const matchesFilter = activeFilter === "all" || dpi.layer === activeFilter;
      const relatedNames = ecosystems
        .filter((related) => dpi.relatedIds?.includes(related.id))
        .map((related) => related.name)
        .join(" ");
      const searchableText = `${dpi.name} ${dpi.description} ${dpiLayerLabels[dpi.layer]} ${relatedNames}`.toLocaleLowerCase();
      return matchesFilter && searchableText.includes(normalizedQuery);
    });
  }, [activeFilter, query]);

  return (
    <section aria-labelledby="dpi-directory-title" className="mx-auto max-w-7xl px-6 py-16">
      <header className="mx-auto mb-8 max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">DPI directory</p>
        <h2 id="dpi-directory-title" className="mt-3 text-3xl font-bold text-white md:text-4xl">
          Find a DPI. Follow its documented connections.
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-white/65">
          Names, categories, source statuses and destinations follow the project registry. Status labels are not live availability checks.
        </p>
      </header>

      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <label className="block w-full lg:max-w-md">
          <span className="sr-only">Search DPIs</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name, category, or connection"
            className="min-h-12 w-full rounded-xl border border-white/15 bg-white/5 px-4 text-sm text-white placeholder:text-white/45 focus:border-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-300/25"
          />
        </label>
        <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter DPIs by category">
          {filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              aria-pressed={activeFilter === filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`min-h-10 shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300 ${
                activeFilter === filter.value
                  ? "border-cyan-300 bg-cyan-300/15 text-cyan-100"
                  : "border-white/15 text-white/70 hover:bg-white/10"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <p className="mb-4 text-xs text-white/50" aria-live="polite">
        {visibleDpis.length} {visibleDpis.length === 1 ? "entry" : "entries"} · source status shown where specified
      </p>

      {visibleDpis.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3" aria-live="polite">
          {visibleDpis.map((dpi) => (
            <PlatformCard
              key={dpi.id}
              name={dpi.name}
              icon={dpi.icon}
              image={dpi.image}
              description={dpi.description}
              url={dpi.url}
              status={dpi.status}
              modules={dpi.modules}
              beneficiaries={dpi.beneficiaries}
              interoperability={dpi.interoperability}
              maturity={dpi.maturity}
              evolutionSteps={dpi.evolutionSteps}
              isFoundation={dpi.isFoundation}
              relatedIds={dpi.relatedIds}
              label={dpiLayerLabels[dpi.layer]}
              detailHref={dpi.learnMore}
            />
          ))}
        </div>
      ) : (
        <p className="rounded-2xl border border-dashed border-white/20 p-8 text-center text-sm text-white/60" role="status">
          No DPIs match that search. Try a different name or category.
        </p>
      )}

      <p className="mt-5 text-xs leading-relaxed text-white/45">
        “Not specified” means the reviewed source material provides no directory status. External links are shown only when a URL is present in the source registry.
      </p>
    </section>
  );
}
