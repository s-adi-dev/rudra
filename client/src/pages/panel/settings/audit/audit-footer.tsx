import { RowsPerPageSelect } from "@/components/custom ui/rows-per-page-select";
import { Button } from "@/components/ui/button";

interface AuditFooterProps {
  currPage: number;
  totalPages: number;
  limit: number;
  totalLogs: number;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
}

export const AuditFooter = ({
  currPage,
  totalPages,
  limit,
  totalLogs,
  onPageChange,
  onLimitChange,
}: AuditFooterProps) => {
  const total = totalLogs;
  const last = Math.min(limit * currPage, total);
  const first = limit * currPage - limit + 1;

  return (
    <div className="w-full flex flex-wrap-reverse justify-around sm:justify-between items-center gap-2">
      <div className="text-sm text-muted-foreground">
        {`Log Count: ${first} - ${last} of ${total}`}
      </div>
      <div className="flex flex-wrap gap-2 items-center">
        <RowsPerPageSelect value={limit} onChange={onLimitChange} />
        {totalPages > 1 && (
          <>
            <Button
              variant="outline"
              size="sm"
              disabled={currPage <= 1}
              onClick={() => onPageChange(currPage - 1)}
            >
              Previous
            </Button>

            <span className="px-2 text-sm whitespace-nowrap">
              Page {currPage} of {totalPages}
            </span>

            <Button
              variant="outline"
              size="sm"
              disabled={currPage >= totalPages}
              onClick={() => onPageChange(currPage + 1)}
            >
              Next
            </Button>
          </>
        )}
      </div>
    </div>
  );
};
