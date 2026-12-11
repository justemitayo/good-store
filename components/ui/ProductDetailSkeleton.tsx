import { Skeleton } from "@/components/ui/skeleton";
import { CircleChevronLeft } from "lucide-react";

interface ProductDetailsSkeletonProps {
  onBack: () => void;
}

export default function ProductDetailsSkeleton({
  onBack,
}: ProductDetailsSkeletonProps) {
  return (
    <div className="container-layout px-section mt-3 flex flex-col gap-[2rem] w-full">
      <div className="flex items-center justify-between">
        <CircleChevronLeft
          size={30}
          onClick={onBack}
          className="cursor-pointer"
        />

        <div className="flex gap-[1.5rem]">
          <Skeleton className="w-[30px] h-[30px] rounded-md" />
          <Skeleton className="w-[30px] h-[30px] rounded-md" />
        </div>
      </div>

      <div className="md:flex md:items-start md:justify-between md:gap-[2rem]">
        <div className="relative md:w-[70%]">
          <Skeleton className="w-full h-[50vh] md:h-[70vh] rounded-md" />
        </div>

        <div className="md:w-[35%] flex flex-col gap-4">
          <div className="flex items-center justify-between mt-2 gap-3">
            <Skeleton className="w-[60%] h-8" />
            <Skeleton className="w-[25%] h-4" />
          </div>

          <div className="flex flex-col gap-3">
            <Skeleton className="w-24 h-5" />
            <div className="flex gap-2">
              <Skeleton className="w-12 h-12" />
              <Skeleton className="w-12 h-12" />
              <Skeleton className="w-12 h-12" />
            </div>
          </div>


          <div className="flex items-center gap-4">
            <Skeleton className="w-16 h-5" />
            <Skeleton className="w-20 h-6" />
          </div>


          <div className="flex md:justify-center">
            <Skeleton className="w-[13rem] h-[3rem] rounded-lg" />
          </div>


          <div className="flex flex-col gap-2">
            <Skeleton className="w-full h-4" />
            <Skeleton className="w-full h-4" />
            <Skeleton className="w-[80%] h-4" />
            <Skeleton className="w-[60%] h-4" />
          </div>
        </div>
      </div>
    </div>
  );
}