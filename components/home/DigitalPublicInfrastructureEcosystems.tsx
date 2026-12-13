import Link from "next/link";
import Chapter from "@/components/ui/Chapter";
import DpiDirectory from "@/components/home/DpiDirectory";
import CapabilityRegister from "@/components/home/CapabilityRegister";
import { capabilities, invariants, layers } from "@/data/architecture92";
import { ecosystems } from "@/data/ecosystems";
import { dpiarLayers } from "@/data/dpiar";

const linkedDpisByLayer: Record<string, string[]> = {
  "Foundational identity registry": ["fiiziana"],
  "Territorial governance": ["fokontany", "bentanana"],
  "Sector applications": ["fako", "tantsaha", "tsidika", "hety", "radoko", "lanona"],
  "Internal enterprise workspace": ["internal"],
};

const layerReferences: Record<string, { href: string; label: string }> = {
  "Shared operational services": { href: "/reference/volume-iv", label: "Read the platform-services reference" },
  "TVE Core v3.0.0": { href: "/architecture", label: "View Architecture 9.2" },
};

const evidenceExchange = dpiarLayers.find((layer) => layer.isExchange);

export default function DigitalPublicInfrastructureEcosystems() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.18),transparent_50%),linear-gradient(145deg,#07152b,#0b2130_55%,#102d2b)] px-6 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-200">NdaY&apos; Ecosystem · Architecture 9.2</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-bold tracking-tight text-white md:text-6xl">
            One connected foundation. Many autonomous services.
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/75">
            Bridging Innovation and Community for a Sustainable Future
          </p>
          <p className="mt-2 text-sm font-medium tracking-wide text-emerald-100/80">
            Strengthen Identity. Share Values. Inspire Impact.
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/60">
            The v9.2 architecture connects people, communities and institutions through shared foundations while keeping sector operations and actor websites under their owners&apos; control.
          </p>
          <div className="mt-7 flex flex-wrap gap-2" aria-label="NdaY communication values">
            {["People First", "Trust Always", "Local Impact", "Sustainable Future"].map((value) => (
              <span key={value} className="rounded-full border border-emerald-200/20 bg-emerald-200/5 px-3 py-1.5 text-xs font-medium text-emerald-100/90">
                {value}
              </span>
            ))}
          </div>
          <Link href="#dpi-directory-title" className="mt-8 inline-flex min-h-11 items-center rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200">
            Explore the DPI directory <span aria-hidden="true" className="ml-2">→</span>
          </Link>
        </div>
      </section>

      <Chapter
        question="HOW THE PARTS FIT"
        category="Ecosystem Architecture"
        title="Eight connected layers with clear boundaries"
        description="These are architecture roles. They do not mean that every layer or service is currently live."
        align="center"
      >
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {layers.map((layer, index) => {
            const linkedDpis = (linkedDpisByLayer[layer.name] ?? [])
              .map((id) => ecosystems.find((dpi) => dpi.id === id))
              .filter((dpi) => dpi !== undefined);
            const reference = layerReferences[layer.name];

            return (
              <article key={layer.name} className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-emerald-200/80">Layer {String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-base font-semibold text-white">{layer.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{layer.scope}</p>
                {linkedDpis.length > 0 ? (
                  <div className="mt-auto flex flex-wrap gap-2 pt-4">
                    {linkedDpis.map((dpi) => (
                      <Link key={dpi.id} href={dpi.learnMore} className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-cyan-100 transition hover:bg-white/10">
                        {dpi.name}
                      </Link>
                    ))}
                  </div>
                ) : reference ? (
                  <Link href={reference.href} className="mt-auto inline-flex pt-4 text-xs font-semibold text-cyan-200 hover:text-cyan-100">
                    {reference.label} →
                  </Link>
                ) : (
                  <p className="mt-auto pt-4 text-xs text-white/45">No public destination is listed for this layer.</p>
                )}
              </article>
            );
          })}
        </div>
        <p className="mt-4 text-left text-xs text-white/45">
          NdaY&apos;Internal is a planned enterprise workspace shown in Layer 06. It is separate from the public DPI directory and requires staff access.
        </p>
      </Chapter>

      <DpiDirectory />

      <Chapter
        question="SHARED PRINCIPLES"
        category="V9.2 Invariants"
        title="Trust, autonomy and evidence guide the design"
        description="The architecture invariants below are safeguards in the source specification; they are not proof that each capability has been implemented."
        align="center"
      >
        <ol className="grid gap-3 md:grid-cols-2">
          {invariants.map((invariant, index) => (
            <li key={invariant} className="flex gap-3 rounded-xl border border-white/10 bg-white/5 p-4 text-left text-sm leading-relaxed text-white/75">
              <span className="shrink-0 text-xs font-bold text-emerald-200">{String(index + 1).padStart(2, "0")}</span>
              <span>{invariant}</span>
            </li>
          ))}
        </ol>
      </Chapter>

      <section className="mx-auto max-w-6xl px-6 pb-8">
        <div className="rounded-2xl border border-blue-300/20 bg-blue-300/5 p-6 md:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-200">Cross-layer relationship</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Trusted Evidence Exchange</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/65">
            The DPIAR stack describes bidirectional data flow between DPIs. The reviewed sources do not specify a live operational status or a detailed exchange route.
          </p>
          <div className="mt-4 flex flex-wrap gap-2" aria-label="DPIs named in the exchange diagram">
            {evidenceExchange?.children?.map((child) => (
              child.href ? (
                <Link key={child.id} href={child.href} className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/80 hover:bg-white/10">
                  {child.label}
                </Link>
              ) : (
                <span key={child.id} className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/60">
                  {child.label}
                </span>
              )
            ))}
          </div>
        </div>
      </section>

      <Chapter
        question="CAPABILITY STATUS"
        category="V9.2 Registry"
        title="Status is explicit"
        description="Implementation labels come from the project capability register. Planned or blocked entries are not presented as live services."
        align="center"
      >
        <CapabilityRegister />
        <p className="mt-4 text-left text-xs text-white/45">
          Source-listed capabilities: {capabilities.length}. Source statuses are not live health checks.
        </p>
      </Chapter>

      <p className="mx-auto max-w-6xl px-6 pb-12 text-center text-xs text-white/40">
        Digital Public Infrastructure for People. For Madagascar. For the Future.
      </p>
    </main>
  );
}
