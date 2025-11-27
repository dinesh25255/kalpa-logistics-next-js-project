import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import FormSkeleton from "../shared/FormSkeleton";

const VendorProfileSkeleton = () => {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="space-y-2">
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-4 w-48" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Image */}
        <Card className="md:col-span-1">
          <CardHeader>
            <Skeleton className="h-6 w-32" />
          </CardHeader>
          <CardContent className="flex flex-col items-center space-y-4">
            <Skeleton className="h-32 w-32 rounded-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-4 w-48 text-center" />
          </CardContent>
        </Card>

        {/* Profile Details */}
        <div className="md:col-span-2">
          <FormSkeleton fieldCount={5} includeTextArea={true} />
        </div>
      </div>
    </div>
  );
};

export default VendorProfileSkeleton;
