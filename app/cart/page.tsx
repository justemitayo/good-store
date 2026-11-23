'use client'
import { CartCard } from '../content/cartCard'
import { CircleChevronLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function CartPage () {
  const router = useRouter()
  return (
    <div className='container-layout flex items-center justify-center w-full overflow-hidden '>
      <div className='px-section flex flex-col h-[87vh] w-full'>
      <div className='flex flex-[10] items-center gap-10'>
        <CircleChevronLeft  size={30} className='cursor-pointer' onClick={() => router.back()}/>
          <div  className=' flex items-center justify-center'>
            <h1 className='text-2xl tracking-[1.05]'>YOUR SELECTIONS</h1>
          </div>  
      </div>
        <div className='flex-[75] min-h-0 flex justify-center p-4 overflow-y-auto'>
          <div className='w-full max-w-[816px] flex flex-row flex-wrap content-start items-start justify-start gap-4'>
            <CartCard />
          </div>
        </div>
        <div className='flex-[15] bg-green-900'>
          <p>heyy</p>
        </div>
      </div>
    </div>
  )
}
