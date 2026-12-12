/**
 * Promo de evento / feria.
 *
 * PARA APAGARLA: pon `activa: false`. La web vuelve a ser la de siempre
 * (los cuatro productos, los carteles y la cinta normal).
 *
 * OJO: el PRECIO REAL lo cobra Supabase, no este archivo. Antes de activar la promo,
 * Sebas debe dejar en su panel (Menú) la Street Carioca a $25.000 y apagar la Abacaxi.
 * Si en la base sigue a otro precio, la web muestra el precio real (nunca uno falso).
 */
export const PROMO = {
  activa: true,
  /** Producto de la promo (id de catalogo_web) */
  productoId: "street-carioca",
  /** Precio por unidad que debe tener en Supabase (también es el respaldo si la base no responde) */
  precioUnidad: 25000,
  /** Productos que no se muestran mientras dure la promo */
  ocultos: ["street-abacaxi"] as string[],
  etiqueta: "Promo de feria",
};
