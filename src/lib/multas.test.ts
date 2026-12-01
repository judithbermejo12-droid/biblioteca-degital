import { describe, test, expect } from "vitest";
import {
  calcularMulta,
  estaBloqueado,
  calcularFechaVencimiento,
} from "./multas";

describe("Modulo de multas", () => {
  const fecha = new Date("2026-11-01");

  test("1. Devolucion a tiempo", () => {
    expect(calcularMulta(fecha, new Date("2026-11-05"), "estudiante")).toBe(0);
  });

  test("2. Estudiante con un dia de retraso", () => {
    expect(calcularMulta(fecha, new Date("2026-11-09"), "estudiante")).toBe(0.25);
  });

  test("3. Estudiante con cinco dias de retraso", () => {
    expect(calcularMulta(fecha, new Date("2026-11-13"), "estudiante")).toBe(1.25);
  });

  test("4. Docente con tres dias de retraso", () => {
    expect(calcularMulta(fecha, new Date("2026-11-19"), "docente")).toBe(0.75);
  });

  test("5. Externo con diez dias de retraso", () => {
    expect(calcularMulta(fecha, new Date("2026-11-14"), "externo")).toBe(2.50);
  });

  test("6. Multa de 4.99 no bloquea", () => {
    expect(estaBloqueado(4.99)).toBe(false);
  });

  test("7. Multa de 5 bloquea", () => {
    expect(estaBloqueado(5)).toBe(true);
  });

  test("8. Multa de 8.50 bloquea", () => {
    expect(estaBloqueado(8.50)).toBe(true);
  });

  test("9. Vencimiento estudiante", () => {
    expect(calcularFechaVencimiento(fecha, "estudiante")).toEqual(new Date("2026-11-08"));
  });

  test("10. Vencimiento docente", () => {
    expect(calcularFechaVencimiento(fecha, "docente")).toEqual(new Date("2026-11-16"));
  });

  test("11. Vencimiento externo", () => {
    expect(calcularFechaVencimiento(fecha, "externo")).toEqual(new Date("2026-11-04"));
  });

  test("12. Devolucion en fecha limite", () => {
    expect(calcularMulta(fecha, new Date("2026-11-08"), "estudiante")).toBe(0);
  });
});
