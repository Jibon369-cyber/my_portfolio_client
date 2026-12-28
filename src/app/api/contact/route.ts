import { NextResponse } from "next/server";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 25_000;

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { message: "The message is too large." },
      { status: 413 },
    );
  }

  let body: string;
  try {
    body = await request.text();
  } catch {
    return NextResponse.json(
      { message: "The request could not be read." },
      { status: 400 },
    );
  }

  if (body.length > MAX_BODY_BYTES) {
    return NextResponse.json(
      { message: "The message is too large." },
      { status: 413 },
    );
  }

  const apiUrl = (process.env.API_URL ?? "http://localhost:5000").replace(
    /\/$/,
    "",
  );

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15_000);

  try {
    const response = await fetch(`${apiUrl}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      cache: "no-store",
      signal: controller.signal,
    });

    const data = await response.json().catch(() => ({
      message: "The contact service returned an unexpected response.",
    }));

    return NextResponse.json(data, { status: response.status });
  } catch {
    return NextResponse.json(
      {
        message:
          "The contact service is unavailable right now. Please email me directly.",
      },
      { status: 503 },
    );
  } finally {
    clearTimeout(timeout);
  }
}
