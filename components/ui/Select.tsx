import { ChevronDown } from "lucide-react";
import type { SelectHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "children"> {
  id: string;
  label: string;
  options: readonly SelectOption[];
}

export function Select({ id, label, options, className, ...props }: SelectProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-[11px] font-medium text-muted">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          className="h-9 w-full min-w-[132px] appearance-none rounded-[4px] border border-line bg-surface pl-3 pr-8 text-[13px] text-ink transition-colors hover:border-line-strong focus-visible:border-accent"
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
        />
      </div>
    </div>
  );
}
