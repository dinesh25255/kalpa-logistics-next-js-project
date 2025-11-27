import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";

const VendorMessagesSkeleton = () => {
  return (
    <div className="h-[calc(100vh-120px)] flex gap-6">
      {/* Conversation List */}
      <Card className="w-80 flex-shrink-0 flex flex-col">
        <div className="p-4 border-b border-border space-y-4">
          <Skeleton className="h-8 w-32" />
          <Skeleton className="h-10 w-full" />
        </div>
        <div className="flex-1 overflow-hidden p-2 space-y-2">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="flex gap-3 p-3 rounded-lg border border-border"
            >
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="flex-1 space-y-2">
                <div className="flex justify-between">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-3 w-12" />
                </div>
                <Skeleton className="h-3 w-full" />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Chat Area */}
      <Card className="flex-1 flex flex-col">
        <div className="p-4 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div className="space-y-1">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-20" />
            </div>
          </div>
          <Skeleton className="h-8 w-8 rounded-full" />
        </div>

        <div className="flex-1 p-4 space-y-4">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className={`flex ${
                i % 2 === 0 ? "justify-start" : "justify-end"
              }`}
            >
              <div
                className={`max-w-[70%] space-y-1 ${
                  i % 2 === 0 ? "" : "items-end flex flex-col"
                }`}
              >
                <Skeleton
                  className={`h-16 w-64 rounded-2xl ${
                    i % 2 === 0 ? "rounded-tl-none" : "rounded-tr-none"
                  }`}
                />
                <Skeleton className="h-3 w-12" />
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-border flex gap-4">
          <Skeleton className="h-10 w-10 rounded-full" />
          <Skeleton className="h-10 flex-1 rounded-full" />
          <Skeleton className="h-10 w-10 rounded-full" />
        </div>
      </Card>
    </div>
  );
};

export default VendorMessagesSkeleton;
