"use client";

import ReportsFilters from "@/app/components/dashboard/reportes/reports-filters";
import ReportCard from "@/app/components/dashboard/reportes/report-card";
import ReportGeneratorModal from "@/app/components/dashboard/reportes/report-generator-modal";
import { can, type Role } from "@/libs/permissions";
import { useEffect, useState } from "react";
import { startOfMonth, format } from "date-fns";
import {
  ChartColumn,
  Users,
  BriefcaseBusiness,
  Wallet,
  HandCoins,
  Building2,
} from "lucide-react";
import {
  ReportType,
  ReportDefinition,
  GenerateReportPayload,
} from "@/libs/reportes";

type ReportesPageProps = {
  role: Role;
};

type ReportFilters = {
  fechaDesde: string;
  fechaHasta: string;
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
  const [filters, setFilters] = useState<ReportFilters>({
    fechaDesde: format(startOfMonth(new Date()), "yyyy-MM-dd"),
    fechaHasta: format(new Date(), "yyyy-MM-dd"),
  });
  const [selectedReport, setSelectedReport] = useState<ReportType | null>(null);
  const selectedReportData = reports.find(
    (report) => report.id === selectedReport,
  );

  return (
    <div className="w-full rounded-lg bg-fourth-gray p-6">
      <div className="mb-4 flex md:items-center justify-between flex-col md:flex-row gap-4">
        <div>
          <h1 className="font-inter text-4xl font-bold text-fifth-gray">
            Reportes
          </h1>
        </div>
      </div>
      <ReportsFilters filters={filters} onChange={setFilters} />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 mt-4">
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
          onGenerate={(payload: GenerateReportPayload) => {
            console.log("Generar reporte:", payload);
          }}
        />
      )}
    </div>
  );
}
