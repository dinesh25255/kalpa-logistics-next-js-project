import { Skeleton } from "@/components/ui/skeleton";
import FormSkeleton from "../shared/FormSkeleton";

const ContactPageSkeleton = () => {
  return (
    <div className="container mx-auto px-4 py-8 md:px-8 lg:px-16">
      <div className="text-center space-y-4 mb-12">
        <Skeleton className="h-10 w-64 mx-auto" />
        <Skeleton className="h-4 w-1/2 mx-auto" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <FormSkeleton fieldCount={4} />

        <div className="space-y-8">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="h-6 w-32" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          ))}
          <Skeleton className="w-full h-[300px] rounded-xl" />
        </div>
      </div>
    </div>
  );
};

export default ContactPageSkeleton;
