import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import {
  evaluateTerritorialViability,
  validateTveEvaluationRequest,
} from "@/lib/api/tveGateway";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const gatewayToken = process.env.TVE_GATEWAY_TOKEN;
  if (!gatewayToken) {
    return NextResponse.json({ error: "TVE gateway credentials are not configured." }, { status: 503 });
  }
  const suppliedToken = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? "";
  const expected = Buffer.from(gatewayToken);
  const supplied = Buffer.from(suppliedToken);
  if (expected.length !== supplied.length || !timingSafeEqual(expected, supplied)) {
    return NextResponse.json({ error: "Unauthorized gateway request." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }
  if (!validateTveEvaluationRequest(body)) {
    return NextResponse.json({ error: "Request must include a supported sector, territory code, and evidence object." }, { status: 400 });
  }

  try {
    const upstream = await evaluateTerritorialViability(body);
    const responseBody = await upstream.text();
    return new Response(responseBody, {
      status: upstream.status,
      headers: {
        "content-type": upstream.headers.get("content-type") ?? "application/json",
        "cache-control": "no-store",
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "TVE evaluation failed.";
    const status = message.startsWith("TVE gateway is not configured") ? 503 : 502;
    return NextResponse.json({ error: message }, { status });
  }
}
