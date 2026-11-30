import { describe, expect, it } from "vitest";
import { calcularTotal } from "../../src/carrito/calcularTotal";

describe("calcularTotal", () => {
  it("devuelve 0 cuando el carrito está vacío", () => {
    expect(calcularTotal([])).toBe(0);
  });

  it("calcula el total de un producto con descuento redondeado a 2 decimales", () => {
    expect(calcularTotal([{ precio: 100, cantidad: 2, descuento: 0.25 }])).toBe(
      150,
    );
    expect(
      calcularTotal([{ precio: 19.99, cantidad: 3, descuento: 0.15 }]),
    ).toBe(50.97);
  });

  it('lanza un Error con el mensaje "Cantidad inválida" si alguna cantidad es negativa', () => {
    expect(() =>
      calcularTotal([{ precio: 50, cantidad: -1 }]),
    ).toThrowError(new Error("Cantidad inválida"));
  });
});
