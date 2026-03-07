import sql from "../../../../backend/db.js";
import { ensureSchema } from "../../../../backend/ensureSchema.js";

function hasAdminSession(req) {
  const cookieHeader = req.headers.get("cookie") || "";
  return cookieHeader.split(";").some((part) => part.trim() === "admin_session=1");
}

function isAuthorized(req) {
  if (hasAdminSession(req)) return true;

  const expected = process.env.ADMIN_DASHBOARD_KEY;
  if (!expected) return true;

  const provided = req.headers.get("x-admin-key");
  return provided === expected;
}

function normalizePayload(body) {
  const images = Array.isArray(body.images) ? body.images.filter(Boolean) : [];
  const sizes = Array.isArray(body.sizes) ? body.sizes.map(Number).filter((n) => !Number.isNaN(n)) : [];
  const soldOutSizes = Array.isArray(body.sold_out_sizes)
    ? body.sold_out_sizes.map(Number).filter((n) => !Number.isNaN(n))
    : [];

  const candidateImage = String(body.image ?? "").trim();
  const image = candidateImage || images[0] || "/1.webp";

  return {
    title: String(body.title ?? "").trim(),
    price: Number(body.price ?? 0),
    image,
    rating: Number(body.rating ?? 0),
    isInPromotion: Boolean(body.is_in_promotion),
    isBestSeller: Boolean(body.is_best_seller),
    offerPrice:
      body.offer_price === null || body.offer_price === undefined || body.offer_price === ""
        ? null
        : Number(body.offer_price),
    images,
    sizes,
    soldOutSizes,
  };
}

export async function GET(req) {
  try {
    await ensureSchema();

    if (!isAuthorized(req)) {
      return new Response("Unauthorized", { status: 401 });
    }

    const products = await sql`
      SELECT
        id,
        created_at,
        updated_at,
        title,
        price,
        image,
        rating,
        is_in_promotion,
        is_best_seller,
        offer_price,
        images,
        sizes,
        sold_out_sizes
      FROM products
      ORDER BY id DESC
    `;

    return new Response(JSON.stringify(products), { status: 200 });
  } catch (error) {
    console.error("Error fetching products:", error);
    const message = error instanceof Error ? error.message : "Unknown error";
    return new Response(`Failed to fetch products: ${message}`, { status: 500 });
  }
}

export async function POST(req) {
  try {
    await ensureSchema();

    if (!isAuthorized(req)) {
      return new Response("Unauthorized", { status: 401 });
    }

    const body = await req.json();
    const payload = normalizePayload(body);

    if (!payload.title || Number.isNaN(payload.price)) {
      return new Response("Invalid payload", { status: 400 });
    }

    const result = await sql`
      INSERT INTO products (
        title,
        price,
        image,
        rating,
        is_in_promotion,
        is_best_seller,
        offer_price,
        images,
        sizes,
        sold_out_sizes
      ) VALUES (
        ${payload.title},
        ${payload.price},
        ${payload.image},
        ${payload.rating},
        ${payload.isInPromotion},
        ${payload.isBestSeller},
        ${payload.offerPrice},
        ${sql.json(payload.images)},
        ${sql.json(payload.sizes)},
        ${sql.json(payload.soldOutSizes)}
      )
      RETURNING *
    `;

    return new Response(JSON.stringify(result[0]), { status: 201 });
  } catch (error) {
    console.error("Error creating product:", error);
    const message = error instanceof Error ? error.message : "Unknown error";
    return new Response(`Failed to create product: ${message}`, { status: 500 });
  }
}
