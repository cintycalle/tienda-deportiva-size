"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

function useSubmit(url, onOk) {
  const router = useRouter();
  const [msg, setMsg] = useState(null);
  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    const json = await res.json();
    if (!res.ok) return setMsg({ err: true, text: json.error || "Error" });
    form.reset(); setMsg({ text: "Guardado ✔" }); router.refresh(); onOk?.(json);
  }
  return [submit, msg];
}
const Msg = ({ m }) => m && <small className={m.err ? "err" : "ok"}>{m.text}</small>;

export default function Forms({ tiendas, clientes }) {
  const [subT, mT] = useSubmit("/api/tiendas");
  const [subC, mC] = useSubmit("/api/clientes");
  const [subV, mV] = useSubmit("/api/ventas");
  const hoy = new Date().toISOString().slice(0, 10);
  return (
    <section className="grid">
      <form className="card" onSubmit={subT}>
        <h2>Nueva tienda</h2>
        <input name="nombre" placeholder="Nombre" required />
        <input name="direccion" placeholder="Dirección" />
        <input name="ciudad" placeholder="Ciudad" />
        <button>Registrar tienda</button><Msg m={mT} />
      </form>
      <form className="card" onSubmit={subC}>
        <h2>Nuevo cliente</h2>
        <input name="nombre" placeholder="Nombre" required />
        <input name="apellido" placeholder="Apellido" required />
        <input name="email" type="email" placeholder="Mail" required />
        <button>Registrar cliente</button><Msg m={mC} />
      </form>
      <form className="card" onSubmit={subV}>
        <h2>Registrar venta</h2>
        <select name="tienda_id" required defaultValue=""><option value="" disabled>Tienda…</option>{tiendas.map((t) => <option key={t.id} value={t.id}>{t.nombre}</option>)}</select>
        <select name="cliente_id" required defaultValue=""><option value="" disabled>Cliente…</option>{clientes.map((c) => <option key={c.id} value={c.id}>{c.nombre} {c.apellido}</option>)}</select>
        <input name="producto" placeholder="Producto (ej. Zapatillas running)" required />
        <div className="row"><input name="cantidad" type="number" min="1" defaultValue="1" required /><input name="precio_unitario" type="number" min="0" step="0.01" placeholder="Precio unitario" required /></div>
        <input name="fecha" type="date" defaultValue={hoy} />
        <button>Registrar venta</button><Msg m={mV} />
      </form>
    </section>
  );
}
