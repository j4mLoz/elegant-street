import Carrito from "@/components/Carrito";
import Cartel from "@/components/Cartel";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Historia from "@/components/Historia";
import Menu from "@/components/Menu";
import PromoEvento from "@/components/PromoEvento";
import RegistroVisita from "@/components/RegistroVisita";
import { CarritoProvider } from "@/context/CarritoContext";
import { CARTELES } from "@/data/carteles";
import { PRODUCTOS } from "@/data/menu";
import { PROMO } from "@/data/promo";
import { obtenerEstado } from "@/lib/servicio";

// El horario y el cupo cambian minuto a minuto: se consulta en cada visita
export const dynamic = "force-dynamic";

export default async function Home() {
  const estado = await obtenerEstado();

  // Si Supabase no responde, se usan los precios de respaldo
  const respaldo: Record<string, number> = Object.fromEntries(
    PRODUCTOS.map((p) => [p.id, p.precio]),
  );
  const deLaBase: Record<string, number> | null = estado
    ? Object.fromEntries(estado.productos.map((p) => [p.id, p.precio]))
    : null;
  // Precio y disponibilidad salen de Supabase. Los productos nuevos que la base aún no
  // conoce (mostrarSinBase) se muestran igual, pero el servidor rechaza su pedido.
  const precios: Record<string, number> = deLaBase
    ? {
        ...Object.fromEntries(
          PRODUCTOS.filter((p) => p.mostrarSinBase).map((p) => [p.id, p.precio]),
        ),
        ...deLaBase,
      }
    : { ...respaldo, ...(PROMO.activa ? { [PROMO.productoId]: PROMO.precioUnidad } : {}) };

  // Durante la promo se esconden los productos apagados, aunque la base aún los tenga activos
  if (PROMO.activa) for (const id of PROMO.ocultos) delete precios[id];
  const precioPromo = PROMO.activa ? precios[PROMO.productoId] : undefined;

  return (
    <CarritoProvider precios={precios}>
      <RegistroVisita />
      <main>
        <Hero estado={estado} promo={precioPromo !== undefined} />
        {precioPromo !== undefined ? (
          <PromoEvento precio={precioPromo} />
        ) : (
          <Cartel cartel={CARTELES.cuatro} fondo="carbon" />
        )}
        <Menu precios={precios} />
        {/* La carta trae los precios de siempre dentro de la imagen: se esconde en la promo */}
        {precioPromo === undefined && <Cartel cartel={CARTELES.carta} invertido fondo="carbon" />}
        <Historia />
      </main>
      <Footer />
      <Carrito estado={estado} />
    </CarritoProvider>
  );
}
