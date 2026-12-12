"use client";

import Image from "next/image";
import { useCarrito } from "@/context/CarritoContext";
import { PRODUCTOS } from "@/data/menu";
import { PROMO } from "@/data/promo";
import { cop } from "@/lib/formato";

/**
 * Bloque grande de la promo de feria, justo debajo de la portada.
 * Los botones meten la Carioca al pedido y abren el carrito: dos toques y ya está pidiendo.
 * El precio que se muestra es el que cobra Supabase, nunca uno inventado.
 */
export default function PromoEvento({ precio }: { precio: number }) {
  const { agregar, abrir } = useCarrito();
  const producto = PRODUCTOS.find((p) => p.id === PROMO.productoId);
  if (!producto) return null;
  const { id, nombre } = producto;

  function pedir(cantidad: number) {
    for (let i = 0; i < cantidad; i++) agregar({ id, nombre, precio });
    abrir();
  }

  return (
    <section
      id="promo"
      aria-labelledby="promo-titulo"
      className="grano relative isolate scroll-mt-4 overflow-hidden border-y-4 border-oro bg-carbon px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
        <div className="relative aspect-[4/3] w-full overflow-hidden border-2 border-oro bg-grafito">
          <Image
            src={producto.foto}
            alt={producto.fotoAlt}
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
          <span className="absolute left-0 top-5 -skew-x-6 bg-oro px-5 py-2 font-display text-lg font-black uppercase tracking-widest text-negro">
            <span className="inline-block skew-x-6">{PROMO.etiqueta}</span>
          </span>
        </div>

        <div>
          <p className="-rotate-2 font-marker text-2xl sm:text-3xl">solo por la feria</p>
          <h2 id="promo-titulo" className="mt-3 font-display font-black uppercase leading-[0.86] tracking-tight">
            <span className="block text-[clamp(3.4rem,15vw,7.5rem)]">2 por</span>
            <span className="texto-contorno block tracking-[0.02em] text-[clamp(3.4rem,15vw,7.5rem)]">
              {cop(precio * 2)}
            </span>
          </h2>
          <p className="mt-5 max-w-lg font-body text-lg leading-relaxed text-hueso/80">
            <strong className="font-bold text-hueso">{nombre}</strong>, con mermelada de tocineta y
            doble queso. Y si quieres una sola, también queda a{" "}
            <strong className="font-bold text-hueso">{cop(precio)}</strong>.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <button
              type="button"
              onClick={() => pedir(2)}
              className="btn-oro inline-flex items-center justify-center gap-3 bg-oro px-8 py-5 font-display text-xl font-extrabold uppercase tracking-widest text-negro shadow-[5px_5px_0_0_rgba(255,255,255,0.35)] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0_0_rgba(255,255,255,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-oro"
            >
              Pedir 2 por {cop(precio * 2)} <span aria-hidden="true">→</span>
            </button>
            <button
              type="button"
              onClick={() => pedir(1)}
              className="inline-flex items-center justify-center border-2 border-oro px-6 py-5 font-display text-lg font-extrabold uppercase tracking-widest text-oro transition-colors hover:bg-oro hover:text-negro focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-oro"
            >
              Pedir 1 por {cop(precio)}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
