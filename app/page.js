import { sql } from "@/lib/db";
import Forms from "./forms";

export const dynamic = "force-dynamic";
const money = (n) => Number(n).toLocaleString("es-AR", { style: "currency", currency: "ARS" });

export default async function Home() {
  const [tiendas, clientes, hoy, ventasHoy, recientes] = await Promise.all([
    sql`SELECT * FROM tiendas ORDER BY nombre`,
    sql`SELECT * FROM clientes ORDER BY creado_en DESC`,
    sql`SELECT COALESCE(SUM(cantidad*precio_unitario),0) AS total, COUNT(*) AS n FROM ventas WHERE fecha = CURRENT_DATE`,
    sql`SELECT t.nombre, SUM(v.cantidad*v.precio_unitario) AS total, COUNT(*) AS n
        FROM ventas v JOIN tiendas t ON t.id=v.tienda_id WHERE v.fecha=CURRENT_DATE GROUP BY t.nombre ORDER BY total DESC`,
    sql`SELECT v.id, v.fecha, v.producto, v.cantidad, v.precio_unitario, t.nombre AS tienda, c.nombre||' '||c.apellido AS cliente
        FROM ventas v JOIN tiendas t ON t.id=v.tienda_id JOIN clientes c ON c.id=v.cliente_id
        ORDER BY v.fecha DESC, v.id DESC LIMIT 30`,
  ]);

  return (
    <main>
      <header><h1>🏃 Tienda Deportiva</h1><p>Registro de tiendas, ventas diarias y clientes</p></header>

      <section className="kpis">
        <div className="card"><span>Ventas de hoy</span><b>{money(hoy[0].total)}</b></div>
        <div className="card"><span>Operaciones hoy</span><b>{hoy[0].n}</b></div>
        <div className="card"><span>Tiendas</span><b>{tiendas.length}</b></div>
        <div className="card"><span>Clientes</span><b>{clientes.length}</b></div>
      </section>

      <Forms tiendas={tiendas} clientes={clientes} />

      <section className="card">
        <h2>Ventas de hoy por tienda</h2>
        {ventasHoy.length === 0 ? <p className="muted">Sin ventas hoy.</p> : (
          <table><thead><tr><th>Tienda</th><th>Operaciones</th><th>Total</th></tr></thead><tbody>
            {ventasHoy.map((r) => <tr key={r.nombre}><td>{r.nombre}</td><td>{r.n}</td><td>{money(r.total)}</td></tr>)}
          </tbody></table>
        )}
      </section>

      <section className="card">
        <h2>Últimas ventas</h2>
        {recientes.length === 0 ? <p className="muted">Aún no hay ventas.</p> : (
          <table><thead><tr><th>Fecha</th><th>Tienda</th><th>Cliente</th><th>Producto</th><th>Cant.</th><th>Total</th></tr></thead><tbody>
            {recientes.map((v) => (
              <tr key={v.id}><td>{new Date(v.fecha).toISOString().slice(0, 10)}</td><td>{v.tienda}</td><td>{v.cliente}</td><td>{v.producto}</td><td>{v.cantidad}</td><td>{money(v.cantidad * v.precio_unitario)}</td></tr>
            ))}
          </tbody></table>
        )}
      </section>

      <section className="card">
        <h2>Clientes registrados</h2>
        {clientes.length === 0 ? <p className="muted">Aún no hay clientes.</p> : (
          <table><thead><tr><th>Nombre</th><th>Apellido</th><th>Mail</th></tr></thead><tbody>
            {clientes.map((c) => <tr key={c.id}><td>{c.nombre}</td><td>{c.apellido}</td><td>{c.email}</td></tr>)}
          </tbody></table>
        )}
      </section>
    </main>
  );
}
