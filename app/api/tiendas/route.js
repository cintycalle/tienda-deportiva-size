import { sql } from "@/lib/db";
export async function POST(req) {
  const { nombre, direccion, ciudad } = await req.json();
  if (!nombre?.trim()) return Response.json({ error: "Nombre requerido" }, { status: 400 });
  const r = await sql`INSERT INTO tiendas (nombre, direccion, ciudad) VALUES (${nombre.trim()}, ${direccion || null}, ${ciudad || null}) RETURNING *`;
  return Response.json(r[0], { status: 201 });
}
