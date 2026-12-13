export interface GovernanceRoute {
  path: string;
  label: string;
  purpose: string;
  access: "public" | "authenticated" | "institutional";
}

export interface CommunalMicroPaymentConfig {
  currency: "MGA";
  roundingUnit: 100;
  minimumInstallment: number;
  maximumInstallments: number;
  settlementMode: "cash" | "mobile-money" | "mixed";
}

export interface CommunalGovernanceRegistryEntry {
  id: "ben-tanana";
  name: "NdaY'Ben'Tanàna";
  identityRegistry: "NdaY'Fiiziana";
  routes: GovernanceRoute[];
  payments: CommunalMicroPaymentConfig;
}

export const governanceRegistry: CommunalGovernanceRegistryEntry = {
  id: "ben-tanana",
  name: "NdaY'Ben'Tanàna",
  identityRegistry: "NdaY'Fiiziana",
  // Route definitions are intentionally declared before data bindings and
  // access-control policy so each surface has a stable governance contract.
  routes: [
    { path: "/architecture/ben-tanana", label: "Communal architecture", purpose: "Reference architecture and dependencies", access: "public" },
    { path: "/commune/:communeCode/governance", label: "Governance registry", purpose: "Communal decisions and institutional records", access: "institutional" },
    { path: "/commune/:communeCode/services/:serviceId/fees", label: "Service fees", purpose: "Published municipal service tariffs", access: "public" },
    { path: "/commune/:communeCode/households/:householdId", label: "Household record", purpose: "Fiiziana-linked household registry reference", access: "authenticated" },
  ],
  payments: {
    currency: "MGA",
    roundingUnit: 100,
    minimumInstallment: 100,
    maximumInstallments: 12,
    settlementMode: "mixed",
  },
};

export function calculateCommunalServiceFee(baseAmount: number): number {
  if (!Number.isFinite(baseAmount) || baseAmount < 0) {
    throw new RangeError("Service fee must be a finite, non-negative MGA amount.");
  }
  return Math.ceil(baseAmount / governanceRegistry.payments.roundingUnit)
    * governanceRegistry.payments.roundingUnit;
}
