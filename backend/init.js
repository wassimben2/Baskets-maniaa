import sql from "./db.js";

async function init() {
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
    ALTER TABLE orders
    ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT now()
  `;

  await sql`
    ALTER TABLE orders
    ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'pending'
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
      offer_price NUMERIC(10,2),
      images JSONB NOT NULL DEFAULT '[]'::jsonb,
      sizes JSONB NOT NULL DEFAULT '[]'::jsonb,
      sold_out_sizes JSONB NOT NULL DEFAULT '[]'::jsonb
    )
  `;

  await sql`
    ALTER TABLE products
    ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT now()
  `;

  await sql`
    ALTER TABLE products
    ADD COLUMN IF NOT EXISTS image TEXT NOT NULL DEFAULT ''
  `;

  await sql`
    ALTER TABLE products
    ADD COLUMN IF NOT EXISTS rating NUMERIC(3,1) NOT NULL DEFAULT 0
  `;

  await sql`
    ALTER TABLE products
    ADD COLUMN IF NOT EXISTS is_in_promotion BOOLEAN NOT NULL DEFAULT false
  `;

  await sql`
    ALTER TABLE products
    ADD COLUMN IF NOT EXISTS offer_price NUMERIC(10,2)
  `;

  await sql`
    ALTER TABLE products
    ADD COLUMN IF NOT EXISTS images JSONB NOT NULL DEFAULT '[]'::jsonb
  `;

  await sql`
    ALTER TABLE products
    ADD COLUMN IF NOT EXISTS sizes JSONB NOT NULL DEFAULT '[]'::jsonb
  `;

  await sql`
    ALTER TABLE products
    ADD COLUMN IF NOT EXISTS sold_out_sizes JSONB NOT NULL DEFAULT '[]'::jsonb
  `;
}

init()
  .then(() => process.exit())
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
