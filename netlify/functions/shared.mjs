// Hoodie order settings shared by the order + orders functions.
export const SIZES = ["S", "M", "L", "XL", "2XL", "3XL"];
export const COLORS = ["Black", "White", "Brockport Green"];
export const PRICE = 70; // dollars per hoodie
export const STORE = "hoodie-orders";

export const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

export const clean = (v, max = 200) => String(v ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max);
