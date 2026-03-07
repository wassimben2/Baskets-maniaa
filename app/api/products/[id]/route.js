import sql from "../../../../backend/db.js";
import { ensureSchema } from "../../../../backend/ensureSchema.js";

function mapDbProduct(row) {
  const gallery = Array.isArray(row.images) ? row.images : [];
  const image = row.image || gallery[0] || "/1.webp";
  return {
    id: Number(row.id),
    title: row.title,
    price: Number(row.price),
    image,
    rating: Number(row.rating || 0),
    isInPromotion: Boolean(row.is_in_promotion),
    isBestSeller: Boolean(row.is_best_seller),
    offerPrice: row.offer_price === null ? null : Number(row.offer_price),
    images: gallery,
    sizes: Array.isArray(row.sizes) ? row.sizes.map(Number) : [],
    soldOutsizes: Array.isArray(row.sold_out_sizes) ? row.sold_out_sizes.map(Number) : [],
  };
}

export async function GET(req, context) {
  const rawParams = await context?.params;
  const rawId = Array.isArray(rawParams?.id) ? rawParams.id[0] : rawParams?.id;
  const id = Number(rawId);
  if (Number.isNaN(id)) return new Response("Invalid product ID", { status: 400 });

  try {
    await ensureSchema();

    const rows = await sql`
      SELECT
        id,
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
      WHERE id = ${id}
      LIMIT 1
    `;

    if (rows.length > 0) {
      return new Response(JSON.stringify(mapDbProduct(rows[0])), { status: 200 });
    }

    return new Response("Product not found", { status: 404 });
  } catch (error) {
    console.error("Error fetching public product:", error);
    return new Response("Failed to fetch product", { status: 500 });
  }
}
