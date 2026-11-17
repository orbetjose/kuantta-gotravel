import type { LucideIcon } from "lucide-react";


export type ReportFilters = {
  fechaDesde: string;
  fechaHasta: string;
}

export type ReportFormat = "xlsx" | "csv";

export type ReportDefinition = {
  id: ReportType;
  title: string;
  description: string;
  icon: LucideIcon;
}

export type GenerateReportPayload = {
  report: ReportType;
  filters: ReportFilters;
  format: ReportFormat;
}

export type ReportType =
  | "VENTAS_TOTALES"
  | "VENTAS_ASESOR"
  | "VENTAS_SERVICIO"
  | "INGRESOS"
  | "CARTERA"
  | "VENTAS_PROVEEDOR";