import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface TableSkeletonProps {
  rowCount?: number;
  columnCount?: number;
  showCheckbox?: boolean;
  showActions?: boolean;
}

const TableSkeleton = ({
  rowCount = 5,
  columnCount = 5,
  showCheckbox = true,
  showActions = true,
}: TableSkeletonProps) => {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            {showCheckbox && (
              <TableHead className="w-[50px]">
                <Skeleton className="h-4 w-4 rounded" />
              </TableHead>
            )}
            {[...Array(columnCount)].map((_, i) => (
              <TableHead key={i}>
                <Skeleton className="h-4 w-24" />
              </TableHead>
            ))}
            {showActions && (
              <TableHead className="w-[50px]">
                <Skeleton className="h-8 w-8 rounded-full" />
              </TableHead>
            )}
          </TableRow>
        </TableHeader>
        <TableBody>
          {[...Array(rowCount)].map((_, i) => (
            <TableRow key={i}>
              {showCheckbox && (
                <TableCell>
                  <Skeleton className="h-4 w-4 rounded" />
                </TableCell>
              )}
              {[...Array(columnCount)].map((_, j) => (
                <TableCell key={j}>
                  <Skeleton
                    className={`h-4 rounded ${j === 0 ? "w-32" : "w-16"}`}
                  />
                </TableCell>
              ))}
              {showActions && (
                <TableCell>
                  <Skeleton className="h-8 w-8 rounded-md" />
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default TableSkeleton;
