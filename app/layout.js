import "./globals.css";
export const metadata = { title: "Tienda Deportiva", description: "Registro de tiendas, ventas y clientes" };
export default function RootLayout({ children }) {
  return (<html lang="es"><body>{children}</body></html>);
}
