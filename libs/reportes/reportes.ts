import { prisma } from "@/libs/prisma";
import { EstadoServicio, TipoServicio } from "@/libs/generated/prisma/enums";
import type { Prisma } from "@/libs/generated/prisma/client";
import type { ReportType } from "@/libs/reportes";

// Cantidad de registros que procesaremos por lote.
const BATCH_SIZE = 500;

// Datos necesarios para generar el reporte de ventas.
export type ServicioReporte = Prisma.ServicioGetPayload<{
  include: {
    cliente: true;
    proveedor: true;
    pasajero: true;
    tiquete: true;
    creadoPor: true;
    detalleServicio: true;
  };
}>;

// Calcula el valor comercial de cada servicio.
export function obtenerTotalVenta(servicio: ServicioReporte): number {
  if (servicio.tipo === TipoServicio.TIQUETE) {
    return Number(servicio.tiquete?.totalPagar ?? 0);
  }

  return Number(servicio.detalleServicio?.totalVentaAgencia ?? 0);
}

// Calcula cuánto dinero ha ingresado realmente.
export function obtenerIngreso(servicio: ServicioReporte): number {
  return servicio.pagadoCliente ? obtenerTotalVenta(servicio) : 0;
}

// Calcula cuánto dinero está pendiente por cobrar.
export function obtenerCartera(servicio: ServicioReporte): number {
  return servicio.pagadoCliente ? 0 : obtenerTotalVenta(servicio);
}

// Obtiene el costo pagado al proveedor.
export function obtenerCostoProveedor(servicio: ServicioReporte): number {
  return Number(servicio.detalleServicio?.totalPagado ?? 0);
}

interface FiltrosReporte {
  fechaDesde: Date;
  fechaHasta: Date;
}

export async function* obtenerServiciosReporte(filtros: FiltrosReporte) {
  let cursor: number | undefined;

  while (true) {
    const servicios = await prisma.servicio.findMany({
      where: {
        estado: {
          in: [EstadoServicio.POR_FACTURAR, EstadoServicio.FACTURADO],
        },
        createdAt: {
          gte: filtros.fechaDesde,
          lt: filtros.fechaHasta,
        },
      },
      include: {
        cliente: true,
        proveedor: true,
        pasajero: true,
        creadoPor: true,
        tiquete: true,
        detalleServicio: true,
      },
      orderBy: {
        id: "asc",
      },
      take: BATCH_SIZE,
      ...(cursor !== undefined
        ? {
            cursor: { id: cursor },
            skip: 1,
          }
        : {}),
    });

    if (servicios.length === 0) {
      break;
    }

    yield servicios;

    cursor = servicios[servicios.length - 1].id;
  }
}

export type ResumenGrupo = {
  nombre: string;
  cantidadServicios: number;
  totalVentas: number;
  ingresos: number;
  cartera: number;
  costoProveedores: number;
};

// Agrupa servicios y acumula sus valores financieros.
export function agruparServicios(
  servicios: ServicioReporte[],
  obtenerNombreGrupo: (servicio: ServicioReporte) => string,
): ResumenGrupo[] {
  const grupos = new Map<string, ResumenGrupo>();

  for (const servicio of servicios) {
    const nombre = obtenerNombreGrupo(servicio) || "Sin asignar";

    const grupo = grupos.get(nombre) ?? {
      nombre,
      cantidadServicios: 0,
      totalVentas: 0,
      ingresos: 0,
      cartera: 0,
      costoProveedores: 0,
    };

    grupo.cantidadServicios += 1;
    grupo.totalVentas += obtenerTotalVenta(servicio);
    grupo.ingresos += obtenerIngreso(servicio);
    grupo.cartera += obtenerCartera(servicio);
    grupo.costoProveedores += obtenerCostoProveedor(servicio);

    grupos.set(nombre, grupo);
  }

  return Array.from(grupos.values()).sort(
    (a, b) => b.totalVentas - a.totalVentas,
  );
}

export type ReporteVentasTotales = {
  cantidadServicios: number;
  totalVentas: number;
  ingresos: number;
  cartera: number;
  costosProveedores: number;
  rentabilidadBruta: number;
};

export async function generarReporteVentasTotales(
  filtros: FiltrosReporte,
): Promise<ReporteVentasTotales> {
  const resultado: ReporteVentasTotales = {
    cantidadServicios: 0,
    totalVentas: 0,
    ingresos: 0,
    cartera: 0,
    costosProveedores: 0,
    rentabilidadBruta: 0,
  };

  for await (const lote of obtenerServiciosReporte(filtros)) {
    for (const servicio of lote) {
      resultado.cantidadServicios += 1;
      resultado.totalVentas += obtenerTotalVenta(servicio);
      resultado.ingresos += obtenerIngreso(servicio);
      resultado.cartera += obtenerCartera(servicio);
      resultado.costosProveedores += obtenerCostoProveedor(servicio);
    }
  }

  resultado.rentabilidadBruta =
    resultado.totalVentas - resultado.costosProveedores;

  return resultado;
}

export async function generarReporteVentasAsesor(
  filtros: FiltrosReporte,
): Promise<ResumenGrupo[]> {
  const grupos = new Map<
    string,
    { nombre: string; servicios: ServicioReporte[] }
  >();
  for await (const lote of obtenerServiciosReporte(filtros)) {
    for (const servicio of lote) {
      const idAsesor = servicio.creadoPorId;
      const nombreAsesor = servicio.creadoPor.name || "Sin asignar";

      const grupo = grupos.get(idAsesor) ?? {
        nombre: nombreAsesor,
        servicios: [],
      };

      grupo.servicios.push(servicio);

      grupos.set(idAsesor, grupo);
    }
  }

  return Array.from(grupos.values())
    .map(({ nombre, servicios }) => ({
      nombre,
      cantidadServicios: servicios.length,
      totalVentas: servicios.reduce(
        (total, servicio) => total + obtenerTotalVenta(servicio),
        0,
      ),
      ingresos: servicios.reduce(
        (total, servicio) => total + obtenerIngreso(servicio),
        0,
      ),
      cartera: servicios.reduce(
        (total, servicio) => total + obtenerCartera(servicio),
        0,
      ),
      costoProveedores: servicios.reduce(
        (total, servicio) => total + obtenerCostoProveedor(servicio),
        0,
      ),
    }))
    .sort((a, b) => b.totalVentas - a.totalVentas);
}

export async function generarReporteVentasServicio(
  filtros: FiltrosReporte,
): Promise<ResumenGrupo[]> {
  const etiquetas: Record<TipoServicio, string> = {
    TIQUETE: "Tiquete",
    HOTEL: "Hotel",
    ALQUILER_AUTO: "Alquiler de auto",
    SALON: "Salón",
    EVENTO: "Evento",
    SILLA: "Silla",
    TARJETA_ASISTENCIA: "Tarjeta de asistencia",
    TRASLADO: "Traslado",
    VISA: "Visa",
    WEB_CHECKIN: "Web check-in",
    PLAN_VACACIONAL: "Plan vacacional",
  };

  const servicios: ServicioReporte[] = [];

  for await (const lote of obtenerServiciosReporte(filtros)) {
    servicios.push(...lote);
  }

  return agruparServicios(servicios, (servicio) => etiquetas[servicio.tipo]);
}

export type DetalleFinancieroReporte = {
  idServicio: number;
  fecha: Date;
  tipoServicio: string;
  estado: string;
  formaPago: string;
  proveedor: string;
  asesor: string;
  total: number;
};

export async function generarReporteIngresos(
  filtros: FiltrosReporte,
): Promise<DetalleFinancieroReporte[]> {
  const resultado: DetalleFinancieroReporte[] = [];

  for await (const lote of obtenerServiciosReporte(filtros)) {
    for (const servicio of lote) {
      if (!servicio.pagadoCliente) continue;

      resultado.push({
        idServicio: servicio.id,
        fecha: servicio.createdAt,
        tipoServicio: servicio.tipo,
        estado: servicio.estado,
        formaPago: servicio.formaPago,
        proveedor:
          servicio.proveedor?.nombreComercial ||
          servicio.proveedor?.razonSocial ||
          "Sin proveedor",
        asesor: servicio.creadoPor.name || "Sin asignar",
        total: obtenerIngreso(servicio),
      });
    }
  }

  return resultado.sort((a, b) => b.fecha.getTime() - a.fecha.getTime());
}

export async function generarReporteCartera(
  filtros: FiltrosReporte,
): Promise<DetalleFinancieroReporte[]> {
  const resultado: DetalleFinancieroReporte[] = [];

  for await (const lote of obtenerServiciosReporte(filtros)) {
    for (const servicio of lote) {
      if (servicio.pagadoCliente) continue;

      resultado.push({
        idServicio: servicio.id,
        fecha: servicio.createdAt,
        tipoServicio: servicio.tipo,
        estado: servicio.estado,
        formaPago: servicio.formaPago,
        proveedor:
          servicio.proveedor?.nombreComercial ||
          servicio.proveedor?.razonSocial ||
          "Sin proveedor",
        asesor: servicio.creadoPor.name || "Sin asignar",
        total: obtenerCartera(servicio),
      });
    }
  }

  return resultado.sort((a, b) => b.fecha.getTime() - a.fecha.getTime());
}

export async function generarReporteVentasProveedor(
  filtros: FiltrosReporte,
): Promise<ResumenGrupo[]> {
  const grupos = new Map<
    string,
    { nombre: string; servicios: ServicioReporte[] }
  >();

  for await (const lote of obtenerServiciosReporte(filtros)) {
    for (const servicio of lote) {
      const idProveedor = servicio.proveedorId?.toString() ?? "SIN_PROVEEDOR";

      const nombreProveedor =
        servicio.proveedor?.nombreComercial ||
        servicio.proveedor?.razonSocial ||
        "Sin proveedor";

      const grupo = grupos.get(idProveedor) ?? {
        nombre: nombreProveedor,
        servicios: [],
      };

      grupo.servicios.push(servicio);
      grupos.set(idProveedor, grupo);
    }
  }

  return Array.from(grupos.values())
    .map(({ nombre, servicios }) => ({
      nombre,
      cantidadServicios: servicios.length,
      totalVentas: servicios.reduce(
        (total, servicio) => total + obtenerTotalVenta(servicio),
        0,
      ),
      ingresos: servicios.reduce(
        (total, servicio) => total + obtenerIngreso(servicio),
        0,
      ),
      cartera: servicios.reduce(
        (total, servicio) => total + obtenerCartera(servicio),
        0,
      ),
      costoProveedores: servicios.reduce(
        (total, servicio) => total + obtenerCostoProveedor(servicio),
        0,
      ),
    }))
    .sort((a, b) => b.totalVentas - a.totalVentas);
}

export async function generarReporte(
  reporte: ReportType,
  filtros: FiltrosReporte,
) {
  switch (reporte) {
    case "VENTAS_TOTALES":
      return generarReporteVentasTotales(filtros);

    case "VENTAS_ASESOR":
      return generarReporteVentasAsesor(filtros);

    case "VENTAS_SERVICIO":
      return generarReporteVentasServicio(filtros);

    case "INGRESOS":
      return generarReporteIngresos(filtros);

    case "CARTERA":
      return generarReporteCartera(filtros);

    case "VENTAS_PROVEEDOR":
      return generarReporteVentasProveedor(filtros);

    default: {
      const reporteNoValido: never = reporte;
      throw new Error(`Reporte no soportado: ${reporteNoValido}`);
    }
  }
}
