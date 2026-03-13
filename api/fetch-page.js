export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { url } = req.body;
  if (!url) return res.status(400).json({ error: "URL required" });

  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (compatible; OswaldAuditBot/1.0; +https://oswaldmarketing.com)",
        Accept: "text/html,application/xhtml+xml",
        "Accept-Language": "en-US,en;q=0.9",
      },
      redirect: "follow",
    });

    if (!response.ok) {
      return res.status(200).json({
        html: "",
        error: `Page returned ${response.status}`,
        finalUrl: response.url,
      });
    }

    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("text/html")) {
      return res.status(200).json({ html: "", error: "Not an HTML page", finalUrl: url });
    }

    const html = await response.text();
    // Truncate to ~60k chars to keep AI prompt reasonable
    return res.status(200).json({
      html: html.slice(0, 60000),
      finalUrl: response.url,
    });
  } catch (err) {
    return res.status(200).json({ html: "", error: err.message, finalUrl: url });
  }
}
