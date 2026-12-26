// Each button press needs a fresh result, even when the URL is identical.
export async function GET() {
  try {
    const response = await fetch(
      "https://api.chucknorris.io/jokes/random?category=dev",
      {
        cache: "no-store",
        signal: AbortSignal.timeout(4000),
      },
    );
    if (!response.ok) throw new Error("Quote service unavailable");
    const { value } = await response.json();
    return Response.json(
      { value },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return Response.json({ error: "Quote unavailable" }, { status: 502 });
  }
}
