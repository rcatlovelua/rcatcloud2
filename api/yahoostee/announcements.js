export default function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("Content-Type", "text/plain; charset=utf-8");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET, OPTIONS");
    return res.status(405).send("Method not allowed");
  }

  const announcement = (process.env.YAHOOSTEE_ANNOUNCEMENT || "").trim();
  if (!announcement) {
    return res.status(404).send("No announcement");
  }

  if (announcement.length > 4000) {
    return res.status(500).send("YAHOOSTEE_ANNOUNCEMENT is too long (max 4000 characters)");
  }

  return res.status(200).send(announcement);
}
