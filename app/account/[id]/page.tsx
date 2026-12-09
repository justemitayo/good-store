'use client'

import { useParams } from 'next/navigation'
import { useGetSingleOrder } from '@/app/hook/order/query';
import { useRouter } from 'next/navigation';
import { CircleChevronLeft } from 'lucide-react';
import OrderItem from '@/app/content/orderItem';


export default function OrderId() {
  const {id} = useParams();
  const router = useRouter()

  const {data, isLoading, isError} = useGetSingleOrder(id as string)

  const order = data?.data;


  if(isLoading) {
    return <p className="flex items-center justify-center text-2xl font-bold">loading...</p>
  }
  if(isError) {
    return <p className="flex items-center justify-center text-2xl font-bold">Error loading order card...</p>
  }

  return (
    <div className='container-layout flex items-center justify-center w-full overflow-hidden '>
      <div className='px-section flex flex-col h-[87vh] w-full'>
      <div className='flex flex-[10] items-center gap-10'>
        <CircleChevronLeft  size={30} className='cursor-pointer' onClick={() => router.back()}/>
          <div  className=' flex items-center justify-between gap-2 w-full'>
            <h1 className='text-2xl tracking-[1.05]'>{order?._id}</h1>
            <p>{order?.orderStatus}</p>
          </div>  
      </div>
        <div className='flex-[70] min-h-0 flex justify-center p-4 overflow-y-auto'>
          <div className='w-full max-w-[816px] flex flex-row flex-wrap content-start items-start justify-start gap-4'>
          {order?.items.map((item) => (
            <OrderItem key={item.product} item={item} />
          ))}
          </div>
        </div>
        <div className='flex-[20] pl-18 pt-4 flex flex-col justify-between border-t border-t-purple-500'>
          <div className='flex flex-col gap-1'>
          <p className='text-xl tracking-[1.05]'>{`subTotal: ${order?.subTotal.toFixed(2)}`}</p>
          <p className='text-lg tracking-[1.05]'>{`VAT: ${order?.VAT.toFixed(2)}`}</p>
          <p className='text-2xl tracking-[1.05]'>{`Total: ${order?.total.toFixed(2)}`}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
