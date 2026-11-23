import ExcelJS from "@ayocore/exceljs";

export type ValorReporte =
  | string
  | number
  | boolean
  | Date
  | null
  | undefined;

export type ColumnaReporte = {
  header: string;
  key: string;
  width?: number;
};

export type DatosReporte = {
  nombreHoja: string;
  columnas: ColumnaReporte[];
  filas: Record<string, ValorReporte>[];
};

// Genera un archivo Excel.
export async function generarExcel(
  datos: DatosReporte,
): Promise<Uint8Array> {
  const workbook = new ExcelJS.Workbook();

  workbook.creator = "Kuantta";
  workbook.created = new Date();

  const worksheet = workbook.addWorksheet(
    datos.nombreHoja.slice(0, 31),
  );

  worksheet.columns = datos.columnas.map((columna) => ({
    header: columna.header,
    key: columna.key,
    width: columna.width ?? 20,
  }));

  // Agregamos las filas del reporte.
  datos.filas.forEach((fila) => {
    worksheet.addRow(
      datos.columnas.map((columna) => fila[columna.key] ?? null),
    );
  });

  // Estilos de encabezado.
  const encabezado = worksheet.getRow(1);

  encabezado.font = {
    bold: true,
    color: { argb: "FFFFFFFF" },
  };

  encabezado.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF1F2937" },
  };

  encabezado.alignment = {
    vertical: "middle",
    horizontal: "center",
  };

  encabezado.height = 24;

  // Facilita la navegación por el reporte.
  worksheet.views = [{ state: "frozen", ySplit: 1 }];

  if (datos.columnas.length > 0) {
    worksheet.autoFilter = {
      from: { row: 1, column: 1 },
      to: {
        row: 1,
        column: datos.columnas.length,
      },
    };
  }

  const buffer = await workbook.xlsx.writeBuffer();

  return new Uint8Array(buffer);
}

// Protege los valores CSV y escapa caracteres especiales.
function escaparCSV(valor: ValorReporte): string {
  let texto = valor instanceof Date
    ? valor.toISOString()
    : String(valor ?? "");

  // Evita que Excel interprete textos como fórmulas.
  if (/^[=+\-@\t\r]/.test(texto)) {
    texto = `'${texto}`;
  }

  return `"${texto.replace(/"/g, '""')}"`;
}

// Genera un archivo CSV sin dependencias adicionales.
export function generarCSV(datos: DatosReporte): Uint8Array {
  const encabezados = datos.columnas
    .map((columna) => escaparCSV(columna.header))
    .join(";");

  const filas = datos.filas.map((fila) =>
    datos.columnas
      .map((columna) => escaparCSV(fila[columna.key]))
      .join(";"),
  );

  const contenido = [encabezados, ...filas].join("\r\n");

  // BOM para mejorar la compatibilidad con Excel y caracteres UTF-8.
  return new TextEncoder().encode("\uFEFF" + contenido);
}
