
"use client";

import { useState } from "react";
import { startOfMonth, format } from "date-fns";

import ReportsFilters from "@/app/components/dashboard/reportes/reports-filters";
import ReportCard from "@/app/components/dashboard/reportes/report-card";
import ReportGeneratorModal from "@/app/components/dashboard/reportes/report-generator-modal";

import type { Role } from "@/libs/permissions";
import type {
  ReportType,
  ReportDefinition,
  ReportFilters,
  GenerateReportPayload,
} from "@/libs/reportes";

import {
  ChartColumn,
  Users,
  BriefcaseBusiness,
  Wallet,
  HandCoins,
  Building2,
} from "lucide-react";

type ReportesPageProps = {
  role: Role;
};

const reports: ReportDefinition[] = [
  {
    id: "VENTAS_TOTALES",
    title: "Ventas totales",
    description: "Consulta el detalle de todas las ventas.",
    icon: ChartColumn,
  },
  {
    id: "VENTAS_ASESOR",
    title: "Ventas por asesor",
    description: "Analiza las ventas realizadas por cada asesor.",
    icon: Users,
  },
  {
    id: "VENTAS_SERVICIO",
    title: "Ventas por servicio",
    description: "Consulta las ventas según el tipo de servicio.",
    icon: BriefcaseBusiness,
  },
  {
    id: "INGRESOS",
    title: "Ingresos",
    description: "Consulta los pagos recibidos.",
    icon: Wallet,
  },
  {
    id: "CARTERA",
    title: "Cartera",
    description: "Consulta los saldos pendientes de cobro.",
    icon: HandCoins,
  },
  {
    id: "VENTAS_PROVEEDOR",
    title: "Ventas por proveedor",
    description: "Consulta las ventas asociadas a cada proveedor.",
    icon: Building2,
  },
];

export default function ReportesPage({ role }: ReportesPageProps) {
  const [filters, setFilters] = useState<ReportFilters>(() => ({
    fechaDesde: format(startOfMonth(new Date()), "yyyy-MM-dd"),
    fechaHasta: format(new Date(), "yyyy-MM-dd"),
  }));

  const [selectedReport, setSelectedReport] =
    useState<ReportType | null>(null);

  const selectedReportData = reports.find(
    (report) => report.id === selectedReport,
  );

  const handleGenerate = async (payload: GenerateReportPayload) => {
    const response = await fetch("/api/reportes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);

      throw new Error(
        errorData?.error || "No fue posible generar el reporte.",
      );
    }

    const blob = await response.blob();

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    const disposition = response.headers.get("Content-Disposition");
    const filenameMatch = disposition?.match(/filename="([^"]+)"/i);

    const filename =
      filenameMatch?.[1] ??
      `${payload.report.toLowerCase()}.${payload.format}`;

    link.href = url;
    link.download = filename;

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);

    setSelectedReport(null);
  };

  return (
    <div className="w-full rounded-lg bg-fourth-gray p-6">
      <div className="mb-4 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="font-inter text-4xl font-bold text-fifth-gray">
            Reportes
          </h1>
        </div>
      </div>

      <ReportsFilters filters={filters} onChange={setFilters} />

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {reports.map((report) => (
          <ReportCard
            key={report.id}
            title={report.title}
            description={report.description}
            icon={report.icon}
            onClick={() => setSelectedReport(report.id)}
          />
        ))}
      </div>

      {selectedReportData && (
        <ReportGeneratorModal
          report={selectedReportData}
          filters={filters}
          onClose={() => setSelectedReport(null)}
          onGenerate={handleGenerate}
        />
      )}
    </div>
  );
}
