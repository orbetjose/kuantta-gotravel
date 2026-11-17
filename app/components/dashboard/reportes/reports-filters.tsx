
"use client";

import { ReportFilters } from "@/libs/reportes";

interface ReportFiltersProps {
  filters: ReportFilters;
  onChange: (filters: ReportFilters) => void;
}

export default function ReportsFilters({
  filters,
  onChange,
}: ReportFiltersProps) {
  const updateFilter = (
    field: keyof ReportFilters,
    value: string
  ) => {
    onChange({
      ...filters,
      [field]: value,
    });
  };

  return (
    <div className="flex flex-col md:flex-row md:gap-8 gap-4 mt-4 md:max-w-2xl">
      <div className="flex flex-col gap-1 w-full">
        <label
          htmlFor="fechaDesde"
          className="text-sm font-bold font-inter text-fifth-gray"
        >
          Fecha desde
        </label>

        <input
          id="fechaDesde"
          type="date"
          value={filters.fechaDesde}
          max={filters.fechaHasta || undefined}
          onChange={(e) =>
            updateFilter("fechaDesde", e.target.value)
          }
          className="h-10 rounded-lg border border-gray-300 px-3 font-inter text-sm bg-inputs text-fifth-gray"
        />
      </div>

      <div className="flex flex-col gap-1 w-full">
        <label
          htmlFor="fechaHasta"
          className="text-sm font-bold font-inter text-fifth-gray"
        >
          Fecha hasta
        </label>

        <input
          id="fechaHasta"
          type="date"
          value={filters.fechaHasta}
          min={filters.fechaDesde || undefined}
          onChange={(e) =>
            updateFilter("fechaHasta", e.target.value)
          }
          className="h-10 rounded-lg border border-gray-300 px-3 font-inter text-sm bg-inputs text-fifth-gray"
        />
      </div>
    </div>
  );
}
