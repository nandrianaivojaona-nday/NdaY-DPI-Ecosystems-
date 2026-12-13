export interface DpiDefinition {
  id: string;
  name: string;
  shortName: string;
  sector: string;
  status: string;
  publishedAt: number;
  public: {
    tagline: string;
    description: string;
    icon: string;
    accentColor: string;
    sectors: string[];
    territories: string[];
  };
  actors: Record<string, { label: string; plural: string }>;
  capabilities: Record<string, boolean>;
  engagementKind: string;
  money: {
    currency: string;
    feePercent: number;
    paymentMethods: string[];
    escrowRequired: boolean;
    acknowledgementWindowHours: number;
  };
  kpiIds: string[];
  domainCollections: string[];
  isReference: boolean;
  version: number;
  createdAt: number;
  createdBy: string;
  updatedAt: number;
  updatedBy: string;
}
