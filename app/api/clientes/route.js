import { sql } from "@/lib/db";
export async function POST(req) {
  const { nombre, apellido, email } = await req.json();
  if (!nombre?.trim() || !apellido?.trim() || !/^\S+@\S+\.\S+$/.test(email || ""))
    return Response.json({ error: "Nombre, apellido y mail válidos requeridos" }, { status: 400 });
  try {
    const r = await sql`INSERT INTO clientes (nombre, apellido, email) VALUES (${nombre.trim()}, ${apellido.trim()}, ${email.trim().toLowerCase()}) RETURNING *`;
    return Response.json(r[0], { status: 201 });
  } catch (e) {
    if (e.code === "23505") return Response.json({ error: "Ese mail ya está registrado" }, { status: 409 });
    throw e;
  }
}
