import sql from "../../../../../backend/db.js";
import { ensureSchema } from "../../../../../backend/ensureSchema.js";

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

export async function PATCH(req, { params }) {
  try {
    await ensureSchema();

    if (!isAuthorized(req)) {
      return new Response("Unauthorized", { status: 401 });
    }

    const resolvedParams = await params;
    const id = Number(resolvedParams.id);
    if (Number.isNaN(id)) return new Response("Invalid product ID", { status: 400 });

    const body = await req.json();
    const payload = normalizePayload(body);

    if (!payload.title || Number.isNaN(payload.price)) {
      return new Response("Invalid payload", { status: 400 });
    }

    const result = await sql`
      UPDATE products
      SET
        title = ${payload.title},
        price = ${payload.price},
        image = ${payload.image},
        rating = ${payload.rating},
        is_in_promotion = ${payload.isInPromotion},
        is_best_seller = ${payload.isBestSeller},
        offer_price = ${payload.offerPrice},
        images = ${sql.json(payload.images)},
        sizes = ${sql.json(payload.sizes)},
        sold_out_sizes = ${sql.json(payload.soldOutSizes)},
        updated_at = now()
      WHERE id = ${id}
      RETURNING *
    `;

    if (result.length === 0) {
      return new Response("Product not found", { status: 404 });
    }

    return new Response(JSON.stringify(result[0]), { status: 200 });
  } catch (error) {
    console.error("Error updating product:", error);
    return new Response("Failed to update product", { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    await ensureSchema();

    if (!isAuthorized(req)) {
      return new Response("Unauthorized", { status: 401 });
    }

    const resolvedParams = await params;
    const id = Number(resolvedParams.id);
    if (Number.isNaN(id)) return new Response("Invalid product ID", { status: 400 });

    const result = await sql`
      DELETE FROM products
      WHERE id = ${id}
      RETURNING id
    `;

    if (result.length === 0) {
      return new Response("Product not found", { status: 404 });
    }

    return new Response(JSON.stringify({ ok: true, id }), { status: 200 });
  } catch (error) {
    console.error("Error deleting product:", error);
    return new Response("Failed to delete product", { status: 500 });
  }
}
