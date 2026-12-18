const DEFAULT_BUILD = 120;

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

  const configured = process.env.YAHOOSTEE_LAST_BUILD;
  const build = configured === undefined || configured.trim() === ""
    ? DEFAULT_BUILD
    : Number(configured);

  if (!Number.isSafeInteger(build) || build < 1) {
    return res.status(500).send("Invalid YAHOOSTEE_LAST_BUILD configuration");
  }

  return res.status(200).send(String(build));
}
