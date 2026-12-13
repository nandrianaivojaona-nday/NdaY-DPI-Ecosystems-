import Link from "next/link";
import { governanceRegistry } from "@/data/governanceRegistry";

export const metadata = { title: "NdaY'Ben'Tanàna Architecture | NdaY' DPI Ecosystems" };

export default function BenTanànaArchitecturePage() {
  return (
    <main className="min-h-screen bg-black px-6 py-16 text-white">
      <div className="mx-auto max-w-5xl">
        <Link href="/architecture" className="text-sm text-cyan-300 hover:text-cyan-100">← Ecosystem architecture</Link>
        <p className="mt-10 text-xs uppercase tracking-[0.25em] text-cyan-300">Territorial governance layer</p>
        <h1 className="mt-3 text-4xl font-bold md:text-5xl">{governanceRegistry.name}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/70">
          Communal governance builds on territorial records from NdaY&apos;Fokontany and references
          people, households and institutions through {governanceRegistry.identityRegistry}. It
          publishes communal decisions and service rules while preserving institutional authority.
        </p>

        <section className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-7">
          <h2 className="text-2xl font-semibold">Declared routes</h2>
          <p className="mt-2 text-sm text-white/60">Routes establish the public and institutional surface before persistent data pipelines or access policies are connected.</p>
          <div className="mt-6 grid gap-3">
            {governanceRegistry.routes.map((route) => (
              <article key={route.path} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-medium">{route.label}</h3>
                  <span className="rounded-full border border-cyan-300/20 px-3 py-1 text-xs text-cyan-100">{route.access}</span>
                </div>
                <code className="mt-2 block text-xs text-cyan-200">{route.path}</code>
                <p className="mt-2 text-sm text-white/60">{route.purpose}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-7">
          <h2 className="text-2xl font-semibold">Cash-velocity payment defaults</h2>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2">
            <Value label="Currency" value={governanceRegistry.payments.currency} />
            <Value label="Rounding increment" value={`${governanceRegistry.payments.roundingUnit} MGA`} />
            <Value label="Minimum installment" value={`${governanceRegistry.payments.minimumInstallment} MGA`} />
            <Value label="Settlement" value={governanceRegistry.payments.settlementMode} />
          </dl>
        </section>
        <p className="mt-10 text-sm text-white/55">A world where connected people enjoy a high quality standard of living.</p>
      </div>
    </main>
  );
}

function Value({ label, value }: { label: string; value: string }) {
  return <div className="rounded-xl border border-white/10 bg-black/20 p-4"><dt className="text-xs uppercase tracking-wider text-white/45">{label}</dt><dd className="mt-2 font-medium text-white">{value}</dd></div>;
}
