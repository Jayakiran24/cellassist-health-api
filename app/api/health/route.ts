const decode = (s: string) =>
  s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");

export async function GET(req: Request) {
  const term = new URL(req.url).searchParams.get("term")?.trim();
  if (!term) return Response.json({ error: "term required" }, { status: 400 });

  const res = await fetch(
    `https://wsearch.nlm.nih.gov/ws/query?db=healthTopics&retmax=1&term=${encodeURIComponent(term)}`,
  );
  if (!res.ok)
    return Response.json({ error: "search failed" }, { status: 502 });

  const xml = await res.text();
  const match = xml.match(/<content name="FullSummary">([\s\S]*?)<\/content>/);
  if (!match) {
    return Response.json({
      summary: "",
      note: "No result found. Advise seeing a doctor.",
    });
  }

  const summary = decode(decode(match[1]).replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 3000);

  return Response.json({ source: "MedlinePlus", summary });
}
