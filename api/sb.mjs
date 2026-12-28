export default async function handler(req, res) {
  try {
    const raw = (req.url || "").replace(/^\/api\/sb\/?/, "").split("?")[0] || "perfiles";
    const tabla = raw.replace(/[^a-zA-Z0-9_]/g, "") || "perfiles";
    const r = await fetch(`https://tfgpbrqmvfasjqutfkwc.supabase.co/rest/v1/${tabla}?select=*`, {
      headers: {
        apikey: "sb_publishable_4QV3EmhE7GT0vja3PcLEQw_vPyDrqJV",
        Authorization: "Bearer sb_publishable_4QV3EmhE7GT0vja3PcLEQw_vPyDrqJV"
      }
    });
    const text = await r.text();
    res.status(r.status);
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(text);
  } catch (e) {
    res.status(500);
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ error: String(e && e.message ? e.message : e) }));
  }
}
