
"use client";

import { useState } from "react";
import {
  X,
  Download,
  FileSpreadsheet,
  FileText,
  CalendarDays,
  LoaderCircle,
} from "lucide-react";

import type {
  ReportDefinition,
  ReportFilters,
  ReportFormat,
  GenerateReportPayload,
} from "@/libs/reportes";

interface ReportGeneratorModalProps {
  report: ReportDefinition;
  filters: ReportFilters;
  onClose: () => void;
  onGenerate: (payload: GenerateReportPayload) => Promise<void>;
}

export default function ReportGeneratorModal({
  report,
  filters,
  onClose,
  onGenerate,
}: ReportGeneratorModalProps) {
  const [format, setFormat] = useState<ReportFormat>("xlsx");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);

    try {
      await onGenerate({
        report: report.id,
        filters,
        format,
      });
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "No fue posible generar el reporte.",
      );
    } finally {
      setIsGenerating(false);
    }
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
      onClick={isGenerating ? undefined : onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
        aria-busy={isGenerating}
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
            disabled={isGenerating}
            className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 disabled:opacity-50"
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
              <button
                type="button"
                disabled={isGenerating}
                onClick={() => setFormat("xlsx")}
                className={`flex flex-col items-start gap-3 rounded-xl border p-4 text-left transition-all disabled:opacity-50 ${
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

              <button
                type="button"
                disabled={isGenerating}
                onClick={() => setFormat("csv")}
                className={`flex flex-col items-start gap-3 rounded-xl border p-4 text-left transition-all disabled:opacity-50 ${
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

          {/* Error */}
          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 border-t border-gray-200 p-5">
          <button
            type="button"
            onClick={onClose}
            disabled={isGenerating}
            className="h-10 rounded-lg border border-gray-300 px-4 font-inter text-sm font-semibold text-fifth-gray transition-colors hover:bg-gray-50 disabled:opacity-50"
          >
            Cancelar
          </button>

          <button
            type="button"
            onClick={handleGenerate}
            disabled={isGenerating}
            className="flex h-10 items-center gap-2 rounded-lg bg-primary px-4 font-inter text-sm font-semibold text-white transition-colors hover:opacity-90 bg-primary-blue disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isGenerating ? (
              <>
                <LoaderCircle size={17} className="animate-spin" />
                Generando...
              </>
            ) : (
              <>
                <Download size={17} />
                Generar reporte
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
