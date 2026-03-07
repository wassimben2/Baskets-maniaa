import sql from "../../../backend/db.js";
import { ensureSchema } from "../../../backend/ensureSchema.js";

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

export async function GET() {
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
      ORDER BY id ASC
    `;

    return new Response(JSON.stringify(rows.map(mapDbProduct)), { status: 200 });
  } catch (error) {
    console.error("Error fetching public products:", error);
    return new Response(JSON.stringify([]), { status: 200 });
  }
}
