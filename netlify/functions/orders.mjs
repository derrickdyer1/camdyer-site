// GET  /api/orders  — list every order + counts by size and color (needs passcode)
// POST /api/orders  — { key, paid } marks an order paid / unpaid (needs passcode)
// Passcode = Netlify environment variable ORDERS_PASSCODE, sent in the x-passcode header.
import { getStore } from "@netlify/blobs";
import { SIZES, COLORS, STORE, json } from "./shared.mjs";

export default async (req) => {
  const pass = process.env.ORDERS_PASSCODE || "";
  if (!pass) return json({ error: "ORDERS_PASSCODE is not set in Netlify yet" }, 503);
  if (req.headers.get("x-passcode") !== pass) return json({ error: "Wrong passcode" }, 401);

  const store = getStore({ name: STORE, consistency: "strong" });

  if (req.method === "POST") {
    const b = await req.json().catch(() => ({}));
    if (!b.key || !String(b.key).startsWith("order/")) return json({ error: "Bad key" }, 400);
    const o = await store.get(b.key, { type: "json" });
    if (!o) return json({ error: "Not found" }, 404);
    o.paid = !!b.paid;
    await store.setJSON(b.key, o);
    return json({ ok: true });
  }

  const { blobs } = await store.list({ prefix: "order/" });
  const orders = (await Promise.all(blobs.map(async ({ key }) => ({ key, ...(await store.get(key, { type: "json" })) }))))
    .filter((o) => o && o.id)
    .sort((a, b) => (a.created < b.created ? 1 : -1));

  const counts = {};
  COLORS.forEach((c) => { counts[c] = {}; SIZES.forEach((s) => (counts[c][s] = 0)); });
  let units = 0, paidUnits = 0, owed = 0, collected = 0;
  for (const o of orders) {
    if (counts[o.color] && o.size in counts[o.color]) counts[o.color][o.size] += o.qty;
    units += o.qty;
    if (o.paid) { paidUnits += o.qty; collected += o.total; } else owed += o.total;
  }
  return json({ sizes: SIZES, colors: COLORS, counts, orders,
                totals: { orders: orders.length, units, paidUnits, collected, owed } });
};

export const config = { path: "/api/orders" };
