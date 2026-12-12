// POST /api/order  — saves one hoodie order (size, color, qty, contact) to Netlify Blobs.
import { getStore } from "@netlify/blobs";
import { SIZES, COLORS, PRICE, STORE, json, clean } from "./shared.mjs";

export default async (req) => {
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  let b;
  try { b = await req.json(); } catch { return json({ error: "Bad request" }, 400); }
  if (b.website) return json({ ok: true, id: "OK" }); // honeypot: bots fill hidden field

  const size = clean(b.size, 5), color = clean(b.color, 20);
  const qty = Math.floor(Number(b.qty));
  const name = clean(b.name, 80), contact = clean(b.contact, 120);
  const delivery = b.delivery === "ship" ? "ship" : "pickup";
  const address = delivery === "ship" ? clean(b.address, 300) : "";

  if (!SIZES.includes(size)) return json({ error: "Pick a size" }, 400);
  if (!COLORS.includes(color)) return json({ error: "Pick a color" }, 400);
  if (!(qty >= 1 && qty <= 10)) return json({ error: "Quantity must be 1–10" }, 400);
  if (name.length < 2) return json({ error: "Add your name" }, 400);
  if (contact.length < 5) return json({ error: "Add a phone number or email" }, 400);
  if (delivery === "ship" && address.length < 10) return json({ error: "Add a shipping address" }, 400);

  const now = new Date();
  const id = "H" + now.getTime().toString(36).toUpperCase().slice(-5) + Math.random().toString(36).slice(2, 4).toUpperCase();
  const order = { id, item: "1,000 Point Scorer Hoodie", size, color, qty, total: qty * PRICE,
                  name, contact, delivery, address, paid: false, created: now.toISOString() };
  await getStore({ name: STORE, consistency: "strong" }).setJSON(`order/${now.toISOString()}-${id}`, order);
  return json({ ok: true, id, total: order.total });
};

export const config = { path: "/api/order" };
