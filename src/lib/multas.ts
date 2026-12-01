export type RolUsuario = "estudiante" | "docente" | "externo";

const diasPrestamo: Record<RolUsuario, number> = {
  estudiante: 7,
  docente: 15,
  externo: 3,
};

export function calcularFechaVencimiento(
  fechaPrestamo: Date,
  rolUsuario: RolUsuario,
  esRenovacion = false
): Date {
  const fecha = new Date(fechaPrestamo);
  const dias = diasPrestamo[rolUsuario];

  if (esRenovacion) {
    return new Date(fecha.getTime() + dias * 86400000);
  }

  fecha.setUTCDate(fecha.getUTCDate() + dias);
  return fecha;
}

export function calcularMulta(
  fechaPrestamo: Date,
  fechaDevolucion: Date,
  rolUsuario: RolUsuario
): number {
  const vencimiento = calcularFechaVencimiento(
    fechaPrestamo,
    rolUsuario
  );

  const retraso = Math.max(
    0,
    Math.ceil(
      (fechaDevolucion.getTime() -
        vencimiento.getTime()) / 86400000
    )
  );

  return retraso * 0.25;
}

export function estaBloqueado(
  multaAcumulada: number
): boolean {
  return multaAcumulada >= 5;
}
