import sql from "./db.js";

let schemaReadyPromise = null;

export async function ensureSchema() {
  if (schemaReadyPromise) return schemaReadyPromise;

  schemaReadyPromise = (async () => {
    await sql`
      CREATE TABLE IF NOT EXISTS orders (
        id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        created_at TIMESTAMP DEFAULT now(),
        updated_at TIMESTAMP DEFAULT now(),
        first_name TEXT NOT NULL,
        phone_number TEXT NOT NULL,
        city TEXT NOT NULL,
        commune TEXT NOT NULL,
        basket_name TEXT NOT NULL,
        quantity_basket INT NOT NULL,
        price_basket NUMERIC(10,2) NOT NULL,
        size TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'pending'
      )
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS products (
        id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        created_at TIMESTAMP DEFAULT now(),
        updated_at TIMESTAMP DEFAULT now(),
        title TEXT NOT NULL,
        price NUMERIC(10,2) NOT NULL,
        image TEXT NOT NULL DEFAULT '',
        rating NUMERIC(3,1) NOT NULL DEFAULT 0,
        is_in_promotion BOOLEAN NOT NULL DEFAULT false,
        is_best_seller BOOLEAN NOT NULL DEFAULT false,
        offer_price NUMERIC(10,2),
        images JSONB NOT NULL DEFAULT '[]'::jsonb,
        sizes JSONB NOT NULL DEFAULT '[]'::jsonb,
        sold_out_sizes JSONB NOT NULL DEFAULT '[]'::jsonb
      )
    `;

    await sql`
      ALTER TABLE products
      ADD COLUMN IF NOT EXISTS is_best_seller BOOLEAN NOT NULL DEFAULT false
    `;
  })();

  return schemaReadyPromise;
}
