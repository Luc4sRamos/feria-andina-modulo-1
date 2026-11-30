/**
 * Representa un producto dentro del carrito de compras.
 */
export interface ProductoCarrito {
  /** Precio unitario del producto. */
  precio: number;
  /** Cantidad de unidades del producto (no puede ser negativa). */
  cantidad: number;
  /** Porcentaje de descuento expresado entre 0 y 1 (opcional). */
  descuento?: number;
}

/**
 * Calcula el importe total de los productos del carrito, aplicando descuentos
 * opcionales y redondeando el resultado a 2 decimales.
 *
 * @param items Lista de productos del carrito.
 * @returns Total acumulado redondeado a 2 decimales.
 * @throws {Error} Si algún producto tiene una cantidad negativa ("Cantidad inválida").
 */
export function calcularTotal(items: readonly ProductoCarrito[]): number {
  let total = 0;

  for (const item of items) {
    if (item.cantidad < 0) {
      throw new Error("Cantidad inválida");
    }

    const descuento = item.descuento ?? 0;
    total += item.precio * item.cantidad * (1 - descuento);
  }

  return Math.round((total + Number.EPSILON) * 100) / 100;
}
