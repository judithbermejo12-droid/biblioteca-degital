import { describe, it, expect, vi } from "vitest";
import { iniciarBiblioteca } from "./index";

describe("Biblioteca Digital", () => {
  it("debe iniciar correctamente", () => {
    const consola = vi.spyOn(console, "log");

    iniciarBiblioteca();

    expect(consola).toHaveBeenCalledWith(
      "Sistema de Biblioteca Digital iniciado correctamente",
    );

    consola.mockRestore();
  });
});
