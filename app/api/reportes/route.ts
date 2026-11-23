
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { Role } from "@/libs/generated/prisma/enums";

import {
  generarReporte,
  type ReporteVentasTotales,
  type ResumenGrupo,
  type DetalleFinancieroReporte,
} from "@/libs/reportes/reportes";

import {
  generarExcel,
  generarCSV,
  type DatosReporte,
} from "@/libs/reportes/generador";

import type {
  ReportType,
  ReportFormat,
} from "@/libs/reportes";

// Tipos de reportes permitidos.
const REPORTES_VALIDOS: ReportType[] = [
  "VENTAS_TOTALES",
  "VENTAS_ASESOR",
  "VENTAS_SERVICIO",
  "INGRESOS",
  "CARTERA",
  "VENTAS_PROVEEDOR",
];

// Valida que una fecha tenga formato YYYY-MM-DD y exista.
function esFechaValida(fecha: unknown): fecha is string {
  if (typeof fecha !== "string") return false;

  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
    return false;
  }

  const [anio, mes, dia] = fecha.split("-").map(Number);
  const fechaUTC = new Date(Date.UTC(anio, mes - 1, dia));

  return (
    fechaUTC.getUTCFullYear() === anio &&
    fechaUTC.getUTCMonth() === mes - 1 &&
    fechaUTC.getUTCDate() === dia
  );
}

// Suma un día calendario a una fecha.
function sumarUnDia(fecha: string): string {
  const [anio, mes, dia] = fecha.split("-").map(Number);

  return new Date(
    Date.UTC(anio, mes - 1, dia + 1),
  )
    .toISOString()
    .slice(0, 10);
}

// Convierte las fechas a límites de día en Colombia.
function obtenerRangoFechas(
  fechaDesde: string,
  fechaHasta: string,
) {
  const fechaHastaExclusiva = sumarUnDia(fechaHasta);

  return {
    fechaDesde: new Date(`${fechaDesde}T00:00:00-05:00`),
    fechaHasta: new Date(
      `${fechaHastaExclusiva}T00:00:00-05:00`,
    ),
  };
}

// Prepara las columnas y filas según el reporte seleccionado.
function prepararDatosReporte(
  reporte: ReportType,
  resultado: Awaited<ReturnType<typeof generarReporte>>,
): DatosReporte {
  switch (reporte) {
    case "VENTAS_TOTALES": {
      const datos = resultado as ReporteVentasTotales;

      return {
        nombreHoja: "Ventas totales",
        columnas: [
          { header: "Cantidad de servicios", key: "cantidadServicios" },
          { header: "Total ventas", key: "totalVentas" },
          { header: "Ingresos", key: "ingresos" },
          { header: "Cartera", key: "cartera" },
          { header: "Costos proveedores", key: "costosProveedores" },
          { header: "Rentabilidad bruta", key: "rentabilidadBruta" },
        ],
        filas: [{ ...datos }],
      };
    }

    case "VENTAS_ASESOR":
    case "VENTAS_SERVICIO":
    case "VENTAS_PROVEEDOR": {
      const datos = resultado as ResumenGrupo[];

      return {
        nombreHoja: "Resumen",
        columnas: [
          { header: "Nombre", key: "nombre" },
          { header: "Cantidad de servicios", key: "cantidadServicios" },
          { header: "Total ventas", key: "totalVentas" },
          { header: "Ingresos", key: "ingresos" },
          { header: "Cartera", key: "cartera" },
          { header: "Costos proveedores", key: "costoProveedores" },
        ],
        filas: datos.map((grupo) => ({ ...grupo })),
      };
    }

    case "INGRESOS":
    case "CARTERA": {
      const datos = resultado as DetalleFinancieroReporte[];

      return {
        nombreHoja: reporte === "INGRESOS" ? "Ingresos" : "Cartera",
        columnas: [
          { header: "ID servicio", key: "idServicio" },
          { header: "Fecha", key: "fecha" },
          { header: "Tipo de servicio", key: "tipoServicio" },
          { header: "Estado", key: "estado" },
          { header: "Forma de pago", key: "formaPago" },
          { header: "Proveedor", key: "proveedor" },
          { header: "Asesor", key: "asesor" },
          { header: "Total", key: "total" },
        ],
        filas: datos.map((fila) => ({ ...fila })),
      };
    }
  }
}

export async function POST(request: Request) {
  try {
    // 1. Autenticación y autorización.
    const session = await auth();

    if (!session?.user?.id || !session.user.role) {
      return NextResponse.json(
        { error: "No autenticado." },
        { status: 401 },
      );
    }

    if (session.user.role !== Role.ADMINISTRADOR) {
      return NextResponse.json(
        { error: "No tienes permisos para generar reportes." },
        { status: 403 },
      );
    }

    // 2. Leer y validar el cuerpo de la petición.
    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "El cuerpo de la petición no es válido." },
        { status: 400 },
      );
    }

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Datos de solicitud inválidos." },
        { status: 400 },
      );
    }

    const payload = body as Record<string, unknown>;
    const filtros = payload.filters;

    if (
      typeof filtros !== "object" ||
      filtros === null
    ) {
      return NextResponse.json(
        { error: "Debes proporcionar los filtros del reporte." },
        { status: 400 },
      );
    }

    const filtrosPayload = filtros as Record<string, unknown>;

    const reporte = payload.report;
    const formato = payload.format;
    const fechaDesde = filtrosPayload.fechaDesde;
    const fechaHasta = filtrosPayload.fechaHasta;

    if (
      typeof reporte !== "string" ||
      !REPORTES_VALIDOS.includes(reporte as ReportType)
    ) {
      return NextResponse.json(
        { error: "Tipo de reporte no válido." },
        { status: 400 },
      );
    }

    if (formato !== "xlsx" && formato !== "csv") {
      return NextResponse.json(
        { error: "Formato de archivo no válido." },
        { status: 400 },
      );
    }

    if (
      !esFechaValida(fechaDesde) ||
      !esFechaValida(fechaHasta)
    ) {
      return NextResponse.json(
        { error: "Las fechas proporcionadas no son válidas." },
        { status: 400 },
      );
    }

    if (fechaDesde > fechaHasta) {
      return NextResponse.json(
        { error: "La fecha inicial no puede ser posterior a la fecha final." },
        { status: 400 },
      );
    }

    // 3. Construir el rango de fechas y generar el reporte.
    const rangoFechas = obtenerRangoFechas(
      fechaDesde,
      fechaHasta,
    );

    const resultado = await generarReporte(
      reporte as ReportType,
      rangoFechas,
    );

    // 4. Preparar y generar el archivo.
    const datos = prepararDatosReporte(
      reporte as ReportType,
      resultado,
    );

    const archivo =
      formato === "xlsx"
        ? await generarExcel(datos)
        : generarCSV(datos);

    const nombreArchivo =
      `${reporte.toLowerCase()}_${fechaDesde}_${fechaHasta}.${formato}`;

    const contentType =
      formato === "xlsx"
        ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        : "text/csv; charset=utf-8";

const buffer = new ArrayBuffer(archivo.byteLength);

new Uint8Array(buffer).set(archivo);

return new NextResponse(buffer, {
  status: 200,
  headers: {
    "Content-Type": contentType,
    "Content-Disposition": `attachment; filename="${nombreArchivo}"`,
    "Cache-Control": "no-store",
  },
});
  } catch (error) {
    console.error("Error al generar reporte:", error);

    return NextResponse.json(
      { error: "Ocurrió un error al generar el reporte." },
      { status: 500 },
    );
  }
}
