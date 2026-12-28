import https from "node:https";

function getJson(url, headers) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { headers }, (res) => {
      let body = "";
      res.on("data", (c) => (body += c));
      res.on("end", () => resolve({ status: res.statusCode || 500, body }));
    });
    req.on("error", reject);
  });
}

export default async function handler(req, res) {
  try {
    const raw = (req.url || "").replace(/^\/api\/sb\/?/, "").split("?")[0] || "perfiles";
    const tabla = raw.replace(/[^a-zA-Z0-9_]/g, "") || "perfiles";
    const key = process.env.SUPABASE_KEY || "sb_publishable_4QV3EmhE7GT0vja3PcLEQw_vPyDrqJV";
    const host = process.env.SUPABASE_HOST || "tfgpbrqmvhfasjqufkwc.supabase.co";
    const url = `https://${host}/rest/v1/${tabla}?select=*`; const r = await getJson(url, { apikey: key, Authorization: `Bearer ${key}` });
    res.status(r.status);
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(r.body);
  } catch (e) {
    res.status(500);
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ error: String(e && e.message ? e.message : e) }));
  }
}
