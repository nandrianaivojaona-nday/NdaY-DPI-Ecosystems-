"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronRight } from "lucide-react";
import Link from "next/link";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { dpiarLayers } from "@/data/dpiar";

export default function DPIARStack() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setExpanded((current) => ({ ...current, [id]: !current[id] }));
  };

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-2">
      {dpiarLayers.map((layer) => {
        const isExpanded = expanded[layer.id] ?? false;
        const hasChildren = Boolean(layer.children?.length);
        const childrenId = `dpiar-children-${layer.id}`;

        if (layer.isExchange) {
          return (
            <div key={layer.id} className="w-full">
              <GlassPanel className={`border ${layer.border} bg-linear-to-r ${layer.color}`}>
                <h3 className="text-lg font-bold text-white">{layer.label}</h3>
                <p className="text-sm text-white/70">{layer.subtitle}</p>
              </GlassPanel>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                {layer.children?.map((child) => (
                  child.href ? (
                    <Link key={child.id} href={child.href} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-cyan-100 transition hover:bg-white/10">
                      {child.label}
                    </Link>
                  ) : (
                    <span key={child.id} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/80">
                      {child.label}
                    </span>
                  )
                ))}
              </div>
              <p className="mt-3 text-center text-xs text-white/50">
                Bidirectional architecture relationship; live implementation status is not specified in the source.
              </p>
            </div>
          );
        }

        if (layer.isSurround) {
          return (
            <div key={layer.id} className="w-full">
              <GlassPanel className={`border ${layer.border} bg-linear-to-r ${layer.color}`}>
                <h3 className="text-lg font-bold text-white">{layer.label}</h3>
                <p className="text-sm text-white/70">{layer.subtitle}</p>
                {layer.href && (
                  <Link href={layer.href} className="mt-1 block text-xs text-cyan-300 hover:underline">
                    Learn more →
                  </Link>
                )}
              </GlassPanel>
            </div>
          );
        }

        return (
          <div key={layer.id} className="w-full">
            <GlassPanel className={`border ${layer.border} bg-linear-to-r ${layer.color} ${layer.isRoot ? "border-2 border-cyan-400/60" : ""}`}>
              {hasChildren ? (
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={childrenId}
                  onClick={() => toggle(layer.id)}
                  className="flex w-full items-center justify-center gap-2 rounded-sm text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
                >
                  <span aria-hidden="true" className="text-white/60">
                    {isExpanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                  </span>
                  <span className={`text-lg font-bold text-white ${layer.isRoot ? "text-xl" : ""}`}>{layer.label}</span>
                </button>
              ) : (
                <h3 className={`text-center text-lg font-bold text-white ${layer.isRoot ? "text-xl" : ""}`}>
                  {layer.label}
                </h3>
              )}
              {layer.subtitle && <p className="text-center text-sm text-white/70">{layer.subtitle}</p>}
              {layer.href && !hasChildren && (
                <Link href={layer.href} className="mt-1 block text-center text-xs text-cyan-300 hover:underline">
                  Learn more →
                </Link>
              )}
            </GlassPanel>

            <AnimatePresence initial={false}>
              {isExpanded && hasChildren && (
                <motion.div
                  id={childrenId}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="mt-2 flex flex-wrap justify-center gap-2 rounded-xl bg-white/5 p-3 backdrop-blur-sm">
                    {layer.children?.map((child) => (
                      child.href ? (
                        <Link key={child.id} href={child.href} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/85 transition hover:bg-white/10">
                          {child.label}
                        </Link>
                      ) : (
                        <span key={child.id} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/60">
                          {child.label}
                        </span>
                      )
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
      <p className="mt-2 text-center text-xs text-white/45">
        This diagram shows source-described relationships. Labels without links have no public destination listed.
      </p>
    </div>
  );
}
