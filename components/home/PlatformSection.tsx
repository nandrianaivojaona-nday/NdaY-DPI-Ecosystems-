import PlatformCard from "@/components/home/PlatformCard";
import { dpiLayerLabels, ecosystems } from "@/data/ecosystems";

const publicDpis = ecosystems.filter((dpi) => dpi.isListed !== false);

export default function PlatformSection() {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" aria-label="Digital Public Infrastructure directory">
      {publicDpis.map((dpi) => (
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
  );
}
