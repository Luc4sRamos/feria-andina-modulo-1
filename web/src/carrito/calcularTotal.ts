interface ItemCarrito {
  precio: number;
  cantidad: number;
  descuento?: number;
}

/**
 * Calcula el total del carrito aplicando el descuento de cada producto.
 *
 * El descuento omitido se considera 0 y el total final se redondea a dos
 * decimales.
 *
 * @param items Productos y cantidades que componen el carrito.
 * @returns El importe total del carrito.
 * @throws {Error} Si alguna cantidad es negativa (mensaje: "Cantidad inválida").
 */
export function calcularTotal(items: ItemCarrito[]): number {
  const total = items.reduce((acumulado, { precio, cantidad, descuento = 0 }) => {
    if (cantidad < 0) {
      throw new Error("Cantidad inválida");
    }

    return acumulado + precio * cantidad * (1 - descuento);
  }, 0);

  return Math.round((total + Number.EPSILON) * 100) / 100;
}
