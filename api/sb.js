export default async function handler(req, res) {
  const path = req.query.path || "perfiles";
  const url = `https://tfgpbrqmvfasjqutfkwc.supabase.co/rest/v1/${path}?select=*`;
  const r = await fetch(url, {
    headers: {
      apikey: "sb_publishable_4QV3EmhE7GT0vja3PcLEQw_vPyDrqJV",
      Authorization: "Bearer sb_publishable_4QV3EmhE7GT0vja3PcLEQw_vPyDrqJV"
    }
  });
  const data = await r.text();
  res.status(r.status).setHeader("Content-Type", "application/json").send(data);
}
