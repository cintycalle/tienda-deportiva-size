import { sql } from "@/lib/db";
export async function POST(req) {
  const b = await req.json();
  const tienda = Number(b.tienda_id), cliente = Number(b.cliente_id);
  const cantidad = Number(b.cantidad), precio = Number(b.precio_unitario);
  if (!tienda || !cliente || !b.producto?.trim() || !(cantidad > 0) || !(precio >= 0))
    return Response.json({ error: "Datos de venta inválidos" }, { status: 400 });
  const r = await sql`INSERT INTO ventas (tienda_id, cliente_id, producto, cantidad, precio_unitario, fecha)
    VALUES (${tienda}, ${cliente}, ${b.producto.trim()}, ${cantidad}, ${precio}, COALESCE(${b.fecha || null}::date, CURRENT_DATE)) RETURNING *`;
  return Response.json(r[0], { status: 201 });
}
