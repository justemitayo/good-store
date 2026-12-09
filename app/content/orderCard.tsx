import { useRouter } from "next/navigation";
import { order } from "../types/order"

interface prop {
  order: order;
  isError: boolean;
  isLoading: boolean
}

export default function OrderCard({order, isError, isLoading}: prop) {

  const router = useRouter();

  if(isLoading) {
    return <p className="flex items-center justify-center text-2xl font-bold">loading...</p>
  }
  if(isError) {
    return <p className="flex items-center justify-center text-2xl font-bold">Error loading order card...</p>
  }

  return (
    <div className='px-section w-full max-w-[600px] space-y-3 rounded-2xl bg-transparent py-5 shadow-sm border border-gray-500 cursor-pointer' onClick={() => router.push(`/account/${order._id}`)} >  
      <p>orderId: <span>{order._id}</span></p>
      <p>Total: <span>${(order.total * 100/ 100).toFixed(2)}</span></p>
      <p>No of Items: <span>{order.items.length}</span></p>
      <div className="flex items-center justify-between gap-2 ">
        <p>Date: <span>{}</span></p>
        <p>Status: <span>{order.orderStatus}</span></p>
      </div>
    </div>
  )
}
