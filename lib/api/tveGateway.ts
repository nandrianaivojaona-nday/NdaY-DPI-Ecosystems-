import "server-only";

export const TVE_SECTOR_SOURCES = ["NdaY'Fako", "NdaY'Tantsaha", "NdaY'Tsidika"] as const;
export type TveSectorSource = (typeof TVE_SECTOR_SOURCES)[number];

export interface CensusProxySnapshot {
  territoryCode: string;
  population?: number;
  households?: number;
  observedAt: string;
  source: string;
  confidence?: number;
}

export interface EnvironmentalTelemetry {
  territoryCode: string;
  observedAt: string;
  source: string;
  indicators: Record<string, number | string | boolean | null>;
}

export interface TveEvaluationRequest {
  source: TveSectorSource;
  territoryCode: string;
  evidence: Record<string, unknown>;
  census?: CensusProxySnapshot[];
  environmentalTelemetry?: EnvironmentalTelemetry[];
}

export function isTveSectorSource(value: unknown): value is TveSectorSource {
  return typeof value === "string" && TVE_SECTOR_SOURCES.includes(value as TveSectorSource);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function isCensusSnapshot(value: unknown, territoryCode: string): value is CensusProxySnapshot {
  if (!isRecord(value) || value.territoryCode !== territoryCode
    || typeof value.observedAt !== "string" || !Number.isFinite(Date.parse(value.observedAt))
    || typeof value.source !== "string" || !value.source.trim()) return false;
  if (value.population !== undefined && (typeof value.population !== "number"
    || !Number.isInteger(value.population) || value.population < 0)) return false;
  if (value.households !== undefined && (typeof value.households !== "number"
    || !Number.isInteger(value.households) || value.households < 0)) return false;
  if (value.confidence !== undefined && (typeof value.confidence !== "number"
    || !Number.isFinite(value.confidence) || value.confidence < 0 || value.confidence > 1)) return false;
  return true;
}

function isEnvironmentalTelemetry(value: unknown, territoryCode: string): value is EnvironmentalTelemetry {
  if (!isRecord(value) || value.territoryCode !== territoryCode
    || typeof value.observedAt !== "string" || !Number.isFinite(Date.parse(value.observedAt))
    || typeof value.source !== "string" || !value.source.trim() || !isRecord(value.indicators)) return false;
  return Object.values(value.indicators).every((indicator) => indicator === null
    || typeof indicator === "string" || typeof indicator === "boolean"
    || (typeof indicator === "number" && Number.isFinite(indicator)));
}

export function validateTveEvaluationRequest(value: unknown): value is TveEvaluationRequest {
  if (!isRecord(value)) return false;
  const request = value as Partial<TveEvaluationRequest>;
  if (!isTveSectorSource(request.source) || typeof request.territoryCode !== "string"
    || !request.territoryCode.trim() || !isRecord(request.evidence)) return false;
  if (request.census !== undefined && (!Array.isArray(request.census)
    || !request.census.every((entry) => isCensusSnapshot(entry, request.territoryCode!)))) return false;
  if (request.environmentalTelemetry !== undefined && (!Array.isArray(request.environmentalTelemetry)
    || !request.environmentalTelemetry.every((entry) => isEnvironmentalTelemetry(entry, request.territoryCode!)))) return false;
  // An empty evidence envelope must never reach TVE as a basis for a favorable
  // assessment. Census and environmental proxies count as evidence inputs.
  return Object.keys(request.evidence).length > 0
    || (request.census?.length ?? 0) > 0
    || (request.environmentalTelemetry?.length ?? 0) > 0;
}

export async function evaluateTerritorialViability(payload: TveEvaluationRequest): Promise<Response> {
  const endpoint = process.env.TVE_CORE_ENDPOINT;
  const institutionId = process.env.TVE_INSTITUTION_ID;
  const institutionName = process.env.TVE_INSTITUTION_NAME ?? "NdaY' Individual Enterprise";
  const gatewayToken = process.env.TVE_GATEWAY_TOKEN;
  if (!endpoint || !institutionId || !gatewayToken) {
    throw new Error("TVE gateway is not configured. Set TVE_CORE_ENDPOINT, TVE_INSTITUTION_ID, and TVE_GATEWAY_TOKEN.");
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15_000);
  try {
    return await fetch(endpoint, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "authorization": `Bearer ${gatewayToken}`,
        "x-institution-id": institutionId,
        "x-institution-name": institutionName,
        "x-dpi-source": payload.source,
        "x-dpi-version": "9.2",
        "x-tve-version": "3.0.0",
      },
      body: JSON.stringify({
        ...payload,
        engine: "TVE Core v3.0.0",
        evidenceProxies: {
          census: payload.census ?? [],
          environmentalTelemetry: payload.environmentalTelemetry ?? [],
        },
      }),
      cache: "no-store",
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeout);
  }
}
