import sql from "../../../backend/db.js";
import { ensureSchema } from "../../../backend/ensureSchema.js";

export async function POST(req) {
  try {
    await ensureSchema();

    const {
      //destructurer et verfier que toute les données nécessaires sont présentes dans la requete avant de les inserer dans la base de données
      first_Name,
      phone_Number,
      city,
      commune,
      basket_name,
      quantity_basket,
      price_basket,
      size,
    } = await req.json();

    const result = await sql`
   INSERT INTO orders (first_name , phone_number , city , commune , basket_name ,quantity_basket , price_basket , size)
   VALUES (${first_Name} , ${phone_Number} , ${city} , ${commune} , ${basket_name} , ${quantity_basket} , ${price_basket} , ${size})
   RETURNING *
   `; //inserer les données dans la table orders de la base de données et retourner les données insérées pour confirmer que l'insertion a réussi
    return new Response(JSON.stringify(result), { status: 200 });
  } catch (error) {
    console.error("Error inserting order:", error);
    return new Response("Failed to create order", { status: 500 });
  }
}
