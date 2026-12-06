import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const ROWS_PER_PAGE_OPTIONS = [5, 10, 15, 25, 50, 100];

interface RowsPerPageSelectProps {
  value: number;
  onChange: (value: number) => void;
}

export const RowsPerPageSelect = ({
  value,
  onChange,
}: RowsPerPageSelectProps) => (
  <div className="flex items-center gap-2 whitespace-nowrap">
    <span className="text-sm text-muted-foreground">Rows per page</span>
    <Select
      value={String(value)}
      onValueChange={(next) => onChange(Number(next))}
    >
      <SelectTrigger className="h-9 w-[76px]" aria-label="Rows per page">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {ROWS_PER_PAGE_OPTIONS.map((option) => (
          <SelectItem key={option} value={String(option)}>
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  </div>
);
