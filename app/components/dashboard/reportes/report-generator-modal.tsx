"use client";

import { useState } from "react";
import {
  X,
  Download,
  FileSpreadsheet,
  FileText,
  CalendarDays,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  ReportDefinition,
  ReportFilters,
  ReportFormat,
  GenerateReportPayload,
} from "@/libs/reportes";

interface ReportGeneratorModalProps {
  report: ReportDefinition;
  filters: ReportFilters;
  onClose: () => void;
  onGenerate: (payload: GenerateReportPayload) => void;
}

export default function ReportGeneratorModal({
  report,
  filters,
  onClose,
  onGenerate,
}: ReportGeneratorModalProps) {
  const [format, setFormat] = useState<ReportFormat>("xlsx");

  const handleGenerate = () => {
    onGenerate({
      report: report.id,
      filters,
      format,
    });
  };

  const dateFrom = filters.fechaDesde
    ? filters.fechaDesde.split("-").reverse().join("/")
    : "No definida";

  const dateTo = filters.fechaHasta
    ? filters.fechaHasta.split("-").reverse().join("/")
    : "No definida";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-gray-200 p-5">
          <div className="flex flex-col gap-1">
            <h2 className="font-inter text-lg font-bold text-fifth-gray">
              Generar reporte
            </h2>
            <p className="font-inter text-sm text-gray-500">
              Configura el formato de descarga.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
            aria-label="Cerrar modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex flex-col gap-5 p-5">
          {/* Report information */}
          <div className="flex items-center gap-3 rounded-xl bg-inputs p-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white text-primary">
              <report.icon size={23} />
            </div>

            <div className="flex min-w-0 flex-col gap-1">
              <h3 className="font-inter text-sm font-bold text-primary-blue">
                {report.title}
              </h3>

              <p className="font-inter text-xs text-gray-500">
                {report.description}
              </p>
            </div>
          </div>

          {/* Date range */}
          <div className="flex flex-col gap-2">
            <span className="font-inter text-sm font-bold text-fifth-gray">
              Periodo del reporte
            </span>

            <div className="flex items-center gap-2 rounded-lg border border-gray-200 p-3">
              <CalendarDays size={18} className="text-gray-400" />

              <span className="font-inter text-sm text-fifth-gray">
                {dateFrom} - {dateTo}
              </span>
            </div>
          </div>

          {/* Format selector */}
          <div className="flex flex-col gap-2">
            <span className="font-inter text-sm font-bold text-fifth-gray">
              Formato de descarga
            </span>

            <div className="grid grid-cols-2 gap-3">
              {/* Excel */}
              <button
                type="button"
                onClick={() => setFormat("xlsx")}
                className={`flex flex-col items-start gap-3 rounded-xl border p-4 text-left transition-all ${
                  format === "xlsx"
                    ? "border-primary bg-primary/5"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <FileSpreadsheet size={26} className="text-green-600" />

                <div className="flex flex-col gap-1">
                  <span className="font-inter text-sm font-bold text-fifth-gray">
                    Excel
                  </span>
                  <span className="font-inter text-xs text-gray-500">
                    Archivo .xlsx
                  </span>
                </div>
              </button>

              {/* CSV */}
              <button
                type="button"
                onClick={() => setFormat("csv")}
                className={`flex flex-col items-start gap-3 rounded-xl border p-4 text-left transition-all ${
                  format === "csv"
                    ? "border-primary bg-primary/5"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <FileText size={26} className="text-blue-600" />

                <div className="flex flex-col gap-1">
                  <span className="font-inter text-sm font-bold text-fifth-gray">
                    CSV
                  </span>
                  <span className="font-inter text-xs text-gray-500">
                    Archivo .csv
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 border-t border-gray-200 p-5">
          <button
            type="button"
            onClick={onClose}
            className="h-10 rounded-lg border border-gray-300 px-4 font-inter text-sm font-semibold text-fifth-gray transition-colors hover:bg-gray-50"
          >
            Cancelar
          </button>

          <button
            type="button"
            onClick={handleGenerate}
            className="flex h-10 items-center gap-2 rounded-lg bg-primary px-4 font-inter text-sm font-semibold text-white transition-colors hover:opacity-90 bg-primary-blue"
          >
            <Download size={17} />
            Generar reporte
          </button>
        </div>
      </div>
    </div>
  );
}
