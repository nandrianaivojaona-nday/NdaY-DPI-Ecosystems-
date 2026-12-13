import Link from "next/link";

export const metadata = { title: "NdaY'Fokontany | NdaY' DPI Ecosystems" };

export default function FokontanyArchitecturePage() {
  return (
    <main className="min-h-screen bg-black px-6 py-16 text-white">
      <div className="mx-auto max-w-5xl">
        <Link href="/ecosystem" className="text-sm text-cyan-300 hover:text-cyan-100">← Ecosystem directory</Link>
        <p className="mt-10 text-xs uppercase tracking-[0.25em] text-cyan-300">Territorial foundation</p>
        <h1 className="mt-3 text-4xl font-bold md:text-5xl">NdaY&apos;Fokontany</h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/70">
          Fokontany nodes define the local boundary and household registry references used by
          communal services. Household identity remains anchored in NdaY&apos;Fiiziana; this layer
          stores the territorial link and geofence needed for local administration.
        </p>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <Card title="Boundary checks" text="Coordinates are checked against the stored node polygon; malformed or unknown boundaries are rejected." />
          <Card title="Household QR reference" text="QR metadata links a household record to its Fokontany node and commune code." />
          <Card title="Offline-first records" text="The browser Firestore instance uses persistent local caching and synchronizes queued changes after reconnection." />
        </div>
        <p className="mt-10 text-sm text-white/55">A world where connected people enjoy a high quality standard of living.</p>
      </div>
    </main>
  );
}

function Card({ title, text }: { title: string; text: string }) {
  return <article className="rounded-2xl border border-white/10 bg-white/5 p-6"><h2 className="font-semibold">{title}</h2><p className="mt-3 text-sm leading-relaxed text-white/65">{text}</p></article>;
}
