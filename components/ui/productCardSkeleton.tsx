import { Skeleton } from "./skeleton";

export default function ProductCardSkeleton() {
  return (
    <div className="border rounded-xl md:max-w-[21rem] max-w-[15rem] min-h-[20rem] md:min-h-[27rem] w-full rounded-lg">
      <Skeleton className='w-full h-[10rem] md:h-[14rem] rounded-t-lg'/>
      <div className='flex flex-col gap-7 md:gap-[3rem]'>
      <div className='flex items-center justify-between p-3 gap-[1rem]'>
        <Skeleton className="w-[60%] h-5" />
        <Skeleton className="w-[25%] h-4" />
      </div>
      <div className='flex items-center justify-between p-3 gap-[1rem]'>
        <Skeleton className="w-16 h-6" />
        <Skeleton className="w-[5rem] p-1 rounded-lg" />
      </div>
      </div>
    </div>
  )
}
