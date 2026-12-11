import { Skeleton } from "@/components/ui/skeleton";

export const CartCardSkeleton = () => {
  return (
    <div className="w-full max-w-[400px] h-[160px] shrink-0 overflow-hidden border border-purple-600 rounded-lg flex items-center gap-4">

      <Skeleton className="w-[35%] h-full rounded-l-lg" />

      <div className="flex flex-col gap-4 w-[65%] pr-3">

        <div className="flex items-center justify-between">
          <Skeleton className="w-[60%] h-5" />
          <Skeleton className="w-5 h-5 rounded-full" />
        </div>

        <div className="flex flex-col gap-2">
          <Skeleton className="w-[65%] h-3" />
          <Skeleton className="w-[50%] h-3" />
        </div>

        <div className="flex items-center justify-between">
          <Skeleton className="w-[5.5rem] h-[2rem] rounded-lg" />
          <Skeleton className="w-20 h-6" />
        </div>
      </div>
    </div>
  );
};