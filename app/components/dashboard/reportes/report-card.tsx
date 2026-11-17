"use client";

import { ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ReportCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  onClick: () => void;
}

export default function ReportCard({
  title,
  description,
  icon: Icon,
  onClick,
}: ReportCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex w-full items-center gap-4 rounded-xl border border-gray-200 bg-white p-4 text-left transition-all duration-200 hover:border-primary shadow-sm hover:shadow-md h-30"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-inputs text-primary-blue">
        <Icon size={23} strokeWidth={1.8} />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h3 className="font-inter text-sm font-bold text-primary-blue">
          {title}
        </h3>

        <p className="font-inter text-xs text-fifth-gray">{description}</p>
      </div>

      <ArrowRight
        size={19}
        className="shrink-0 text-gray-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-primary"
      />
    </button>
  );
}
