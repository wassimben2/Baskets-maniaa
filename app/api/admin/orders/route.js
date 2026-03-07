import sql from "../../../../backend/db.js";
import { ensureSchema } from "../../../../backend/ensureSchema.js";

const ALLOWED_STATUSES = ["pending", "confirmed", "delivered", "cancelled"];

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

export async function GET(req) {
  try {
    await ensureSchema();

    if (!isAuthorized(req)) {
      return new Response("Unauthorized", { status: 401 });
    }

    const orders = await sql`
      SELECT
        id,
        created_at,
        updated_at,
        first_name,
        phone_number,
        city,
        commune,
        basket_name,
        quantity_basket,
        price_basket,
        size,
        status
      FROM orders
      ORDER BY created_at DESC
    `;

    return new Response(JSON.stringify(orders), { status: 200 });
  } catch (error) {
    console.error("Error fetching orders:", error);
    const message = error instanceof Error ? error.message : "Unknown error";
    return new Response(`Failed to fetch orders: ${message}`, { status: 500 });
  }
}

export async function PATCH(req) {
  try {
    await ensureSchema();

    if (!isAuthorized(req)) {
      return new Response("Unauthorized", { status: 401 });
    }

    const { id, status } = await req.json();

    if (!id || !ALLOWED_STATUSES.includes(status)) {
      return new Response("Invalid payload", { status: 400 });
    }

    const result = await sql`
      UPDATE orders
      SET status = ${status}, updated_at = now()
      WHERE id = ${id}
      RETURNING *
    `;

    if (result.length === 0) {
      return new Response("Order not found", { status: 404 });
    }

    return new Response(JSON.stringify(result[0]), { status: 200 });
  } catch (error) {
    console.error("Error updating order:", error);
    const message = error instanceof Error ? error.message : "Unknown error";
    return new Response(`Failed to update order: ${message}`, { status: 500 });
  }
}
