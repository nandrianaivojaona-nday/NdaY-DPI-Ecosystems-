import Chapter from "@/components/ui/Chapter";
import Architecture92 from "@/components/home/Architecture92";
import CapabilityRegister from "@/components/home/CapabilityRegister";
import Link from "next/link";

export const metadata = { title: "Architecture 9.2 | NdaY'DPI Ecosystems" };

export default function ArchitecturePage() {
  return (
    <main>
      <Chapter id="arch-92" title="Ecosystem Architecture V9.2" description="One shared TVE, sector autonomy, actor autonomy and public discovery." align="center">
        <Architecture92 />
      </Chapter>
      <Chapter id="capabilities" title="Capability Register" description="Implemented, pilot, planned and blocked capabilities." align="center">
        <CapabilityRegister />
      </Chapter>
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <Link href="/architecture/ben-tanana" className="inline-flex rounded-full border border-cyan-300/30 bg-cyan-400/10 px-5 py-3 text-sm font-medium text-cyan-100 hover:bg-cyan-400/20">
          NdaY&apos;Ben&apos;Tanàna communal architecture →
        </Link>
      </section>
    </main>
  );
}
