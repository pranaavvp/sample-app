import { NextResponse } from "next/server";

const backendBaseUrl = process.env.BACKEND_URL ?? "http://127.0.0.1:8000";

export async function POST(request: Request) {
  const upstreamUrl = `${backendBaseUrl}/api/v1/retrieve`;

  try {
    const body = await request.json();

    const upstreamResponse = await fetch(upstreamUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    const responseText = await upstreamResponse.text();
    const contentType = upstreamResponse.headers.get("content-type") ?? "application/json";

    if (!upstreamResponse.ok) {
      return NextResponse.json(
        {
          error: `Upstream request failed with status ${upstreamResponse.status}.`,
          details: responseText,
        },
        { status: upstreamResponse.status },
      );
    }

    return new NextResponse(responseText, {
      status: upstreamResponse.status,
      headers: {
        "Content-Type": contentType,
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown upstream error.";
    const cause =
      error instanceof Error && error.cause instanceof Error
        ? error.cause.message
        : undefined;

    return NextResponse.json(
      {
        error: "Unable to reach the upstream retrieve endpoint.",
        target: upstreamUrl,
        details: cause ? `${message}: ${cause}` : message,
      },
      { status: 502 },
    );
  }
}